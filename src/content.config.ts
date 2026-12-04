/**
 * Content collections. All state facts live in src/data/states/<slug>.json and are validated
 * here at build time: a missing field, a malformed URL or a citation pointing at a source id
 * that doesn't exist fails the build instead of shipping a wrong page.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// ---------- primitives ----------

// "YYYY-MM-DD". Markdown frontmatter (YAML) turns unquoted dates into Date objects, so accept those too.
const isoDate = z.preprocess((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v), z.iso.date());
const money = z.number().nonnegative();
/** Ids of entries in the state's `sources` array that back this group of facts. */
const src = z.array(z.string()).min(1);

const source = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, 'source ids are lowercase-kebab'),
  title: z.string(),
  publisher: z.string(),
  url: z.url(),
  /** Date someone opened this URL and confirmed the facts citing it. */
  accessed: isoDate,
  /** provider-page = a company's own page (bank, formation service), used only for that company's own terms or prices. */
  kind: z.enum(['fee-schedule', 'form', 'statute', 'agency-page', 'faq', 'instructions', 'provider-page']),
});

/**
 * Machine-readable due date, used for deadline text and (later) the calendar/reminder tools.
 * Keep `dueText` alongside it with the official wording.
 */
const dueRule = z.discriminatedUnion('type', [
  /** Same calendar date every year, e.g. Delaware LLC tax: June 1. */
  z.object({ type: z.literal('fixed'), month: z.number().int().min(1).max(12), day: z.number().int().min(1).max(31) }),
  /** Tied to the formation anniversary month, e.g. Wyoming: first day of anniversary month. */
  z.object({ type: z.literal('anniversary-month'), day: z.union([z.number().int().min(1).max(31), z.literal('last')]) }),
  /** A filing window, e.g. Jan 1 – May 1. */
  z.object({
    type: z.literal('window'),
    start: z.object({ month: z.number().int().min(1).max(12), day: z.number().int().min(1).max(31) }),
    end: z.object({ month: z.number().int().min(1).max(12), day: z.number().int().min(1).max(31) }),
  }),
  /** Anything the types above can't express; `dueText` carries the rule. */
  z.object({ type: z.literal('other') }),
]);

const filingMethod = z.enum(['online', 'mail', 'in-person', 'fax', 'email']);

/** A note line: plain text (cites its group's `src`) or text with its own, more specific citation. */
const note = z.union([z.string(), z.object({ text: z.string(), src })]);

/** A recurring state obligation: annual report, annual tax, biennial statement, etc. */
const obligation = z.object({
  id: z.string(),
  name: z.string(), // official name, e.g. "Annual Report", "Annual Franchise Tax"
  agency: z.string(),
  frequency: z.enum(['annual', 'biennial', 'quarterly']),
  fee: z.object({
    /** flat: the amount. minimum: the lowest amount (can be higher). conditional: the lowest amount when it applies (0 if it varies). */
    amount: money,
    basis: z.enum(['flat', 'minimum', 'conditional']),
    formula: z.string().optional(), // plain-English formula when the amount isn't flat
    /** Required for basis "conditional": when the fee applies, phrased to follow "only if", e.g. "the LLC has New York-source income". */
    appliesIf: z.string().optional(),
  }),
  due: dueRule,
  dueText: z.string(),
  /** Short due wording for tiles and cards, used when `due.type` is "other" (e.g. "Formation month, every 2 years"). */
  dueShort: z.string().optional(),
  /** When the first one is due for a newly formed LLC, if the state says so. */
  firstDue: z.string().optional(),
  late: z.string().optional(),
  consequence: z.string().optional(),
  howToFile: z.string().optional(),
  filingUrl: z.url().optional(),
  src,
});

// ---------- state schema ----------

const stateSchema = z
  .object({
    slug: z.string().regex(/^[a-z-]+$/),
    name: z.string(),
    abbr: z.string().length(2),
    /** Only "verified" states generate public pages. */
    status: z.enum(['verified', 'draft']),
    lastVerified: isoDate,
    sources: z.array(source).min(1),

    agency: z.object({
      name: z.string(),
      url: z.url(),
      onlineFilingUrl: z.url().optional(),
      businessSearchUrl: z.url().optional(),
      src,
    }),

    llc: z.object({
      statute: z.object({ citation: z.string(), url: z.url(), src }),

      formation: z.object({
        document: z.string(), // "Articles of Organization", "Certificate of Formation"...
        formId: z.string().optional(),
        formUrl: z.url().optional(),
        methods: z.array(filingMethod).min(1),
        // Item-level `src` (optional) cites one fact precisely; otherwise the group's `src` is used.
        fees: z.array(z.object({ method: filingMethod, amount: money, note: z.string().optional(), src: src.optional() })).min(1),
        processing: z.array(z.object({ method: filingMethod, time: z.string(), src: src.optional() })).default([]),
        expedite: z.array(z.object({ label: z.string(), amount: money, time: z.string(), src: src.optional() })).default([]),
        notes: z.array(note).default([]),
        src,
      }),

      nameReservation: z
        .object({ available: z.boolean(), required: z.boolean().optional(), fee: money.optional(), duration: z.string().optional(), src })
        .optional(),

      registeredAgent: z.object({
        /** An in-state street address is required (for the agent, or for the registered office). */
        physicalAddressRequired: z.boolean(),
        /** The state doesn't require a registered agent (e.g. Minnesota), even if a registered office address is required. */
        agentOptional: z.boolean().optional(),
        whoMayServe: z.string(),
        canBeOwnAgent: z.boolean(),
        ownAgentConditions: z.string().optional(),
        notes: z.array(note).default([]),
        statute: z.string().optional(),
        src,
      }),

      /** Ongoing state filings/taxes. Empty array = none (explain in `recurringNote`). */
      recurring: z.array(obligation),
      recurringNote: z.object({ text: z.string(), src }).optional(),

      privacy: z.object({ membersListedInFormation: z.boolean(), details: z.string(), src }),
      publication: z.object({ required: z.boolean(), details: z.string().optional(), src }),
      operatingAgreement: z.object({ requiredByStatute: z.boolean(), details: z.string().optional(), src }),
      foreignRegistration: z
        .object({ document: z.string(), fee: money, note: z.string().optional(), src })
        .optional(),
      otherFees: z.array(z.object({ item: z.string(), amount: money, note: z.string().optional(), src })).default([]),
    }),

    /** Notable rule or fee changes worth surfacing ("What changed"). */
    changes: z.array(z.object({ date: isoDate, summary: z.string(), src })).default([]),
  })
  .superRefine((state, ctx) => {
    // Every `src` id used anywhere must exist in `sources`.
    const ids = new Set(state.sources.map((s) => s.id));
    const walk = (node: unknown, path: (string | number)[]) => {
      if (Array.isArray(node)) return node.forEach((v, i) => walk(v, [...path, i]));
      if (node && typeof node === 'object') {
        for (const [k, v] of Object.entries(node)) {
          if (k === 'src' && Array.isArray(v)) {
            v.forEach((id, i) => {
              if (!ids.has(id)) ctx.addIssue({ code: 'custom', path: [...path, k, i], message: `unknown source id "${id}"` });
            });
          } else if (k !== 'sources') walk(v, [...path, k]);
        }
      }
    };
    walk(state, []);
    state.llc.recurring.forEach((o, i) => {
      if (o.fee.basis === 'conditional' && !o.fee.appliesIf)
        ctx.addIssue({ code: 'custom', path: ['llc', 'recurring', i, 'fee', 'appliesIf'], message: 'conditional fees need appliesIf' });
    });
    if (new Set(state.sources.map((s) => s.id)).size !== state.sources.length) {
      ctx.addIssue({ code: 'custom', path: ['sources'], message: 'duplicate source id' });
    }
  });

export type StateData = z.infer<typeof stateSchema>;
export type Obligation = z.infer<typeof obligation>;
export type DueRule = z.infer<typeof dueRule>;
export type Source = z.infer<typeof source>;
export type Note = z.infer<typeof note>;

const states = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/states' }),
  schema: stateSchema,
});

/**
 * Optional hand-written notes per state (src/content/state-notes/<slug>.md). This is the
 * editorial layer that keeps programmatic pages from being thin: practical tips, gotchas,
 * what the official instructions don't say clearly.
 */
const stateNotes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/state-notes' }),
  schema: z.object({
    state: z.string(),
    updated: isoDate,
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

/**
 * Long-form guides (src/content/guides/<slug>.md): non-resident topics, EIN, Form 5472, explainers.
 * Same rule as state data: every fact cites a listed official source. In the Markdown body, cite with
 * [[source-id]] or [[id-1, id-2]]; the page template turns these into numbered citations and the build
 * fails on an unknown id. Drafts render only in `astro dev`.
 */
const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides' }),
  schema: z
    .object({
      /** H1. */
      title: z.string(),
      /** <title> tag if it should differ from the H1. */
      seoTitle: z.string().optional(),
      /** Meta description, also shown as the lede under the H1. */
      description: z.string().max(200),
      /** URL section: /non-resident/<slug>/ or /guides/<slug>/. */
      section: z.enum(['non-resident', 'guides']),
      eyebrow: z.string().optional(),
      status: z.enum(['verified', 'draft']),
      lastVerified: isoDate,
      /** 3–5 one-sentence key points shown in a box at the top. May contain [[id]] citations. */
      takeaways: z.array(z.string()).default([]),
      sources: z.array(source).min(1),
      /** FAQ (also emitted as FAQPage JSON-LD). Answers may contain [[id]] citations. */
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      /** Sort order on hub pages (lower first). */
      order: z.number().default(100),
    })
    .superRefine((g, ctx) => {
      if (new Set(g.sources.map((s) => s.id)).size !== g.sources.length)
        ctx.addIssue({ code: 'custom', path: ['sources'], message: 'duplicate source id' });
    }),
});

export const collections = { states, stateNotes, guides };
