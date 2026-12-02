/**
 * Share images (1200×630 PNG) rendered at build time with satori + sharp, in the brand style.
 * Fonts come from @fontsource packages (WOFF, which satori can read).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

export type OgProps = {
  title: string;
  eyebrow?: string;
  chips?: string[];
};

const font = (pkg: string, file: string) => readFileSync(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));
let fonts: Parameters<typeof satori>[1]['fonts'] | undefined;
const loadFonts = () =>
  (fonts ??= [
    { name: 'Instrument Serif', data: font('instrument-serif', 'instrument-serif-latin-400-normal.woff'), weight: 400, style: 'normal' },
    { name: 'Inter', data: font('inter', 'inter-latin-400-normal.woff'), weight: 400, style: 'normal' },
    { name: 'Inter', data: font('inter', 'inter-latin-600-normal.woff'), weight: 600, style: 'normal' },
  ]);

const mark =
  'data:image/svg+xml;base64,' +
  Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M12 6h16v28l-8-6.2-8 6.2z" fill="#e2492f"/><path d="M20 10.5l1.7 4.8 4.8 1.7-4.8 1.7-1.7 4.8-1.7-4.8-4.8-1.7 4.8-1.7z" fill="#fbfaf6"/></svg>',
  ).toString('base64');

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style, children, ...extra },
});

export async function renderOg({ title, eyebrow, chips = [] }: OgProps): Promise<ArrayBuffer> {
  const size = title.length > 60 ? 64 : title.length > 38 ? 78 : 96;
  const tree = h(
    'div',
    { width: 1200, height: 630, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#141414', padding: '60px 72px 56px', color: '#fbfaf6', fontFamily: 'Inter' },
    [
      h('div', { display: 'flex', alignItems: 'center', gap: 14 }, [
        h('img', { width: 52, height: 52 }, undefined, { src: mark, width: 52, height: 52 }),
        h('div', { fontFamily: 'Instrument Serif', fontSize: 40, letterSpacing: -0.5 }, 'LLC Field Guide'),
      ]),
      h('div', { display: 'flex', flexDirection: 'column', gap: 18 }, [
        ...(eyebrow ? [h('div', { fontSize: 22, fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase', color: '#f0836b' }, eyebrow)] : []),
        h('div', { fontFamily: 'Instrument Serif', fontSize: size, lineHeight: 1.02, letterSpacing: -1, maxWidth: 1040 }, title),
      ]),
      h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, [
        h('div', { display: 'flex', gap: 12, flexWrap: 'wrap', maxWidth: 900 }, chips.slice(0, 4).map((c) =>
          h('div', { display: 'flex', border: '1.5px solid #3a3a3a', borderRadius: 999, padding: '10px 20px', fontSize: 24, color: '#fbfaf6' }, c),
        )),
        h('div', { display: 'flex', fontSize: 22, color: '#b9b3a8' }, 'llcfieldguide.me'),
      ]),
    ],
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: loadFonts() });
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
}
