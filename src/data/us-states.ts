/**
 * All 50 states + DC, with the slug used in /llc/<slug>/ and a position on the 11×8 tile-grid map.
 * Only states whose data file is `status: "verified"` get pages; the rest show as "coming soon".
 */
export interface UsState {
  name: string;
  abbr: string;
  slug: string;
  row: number;
  col: number;
}

const T: [string, string, number, number][] = [
  ['Alaska', 'AK', 0, 0], ['Maine', 'ME', 0, 10],
  ['Vermont', 'VT', 1, 9], ['New Hampshire', 'NH', 1, 10],
  ['Washington', 'WA', 2, 0], ['Idaho', 'ID', 2, 1], ['Montana', 'MT', 2, 2], ['North Dakota', 'ND', 2, 3], ['Minnesota', 'MN', 2, 4],
  ['Illinois', 'IL', 2, 5], ['Wisconsin', 'WI', 2, 6], ['Michigan', 'MI', 2, 7], ['New York', 'NY', 2, 8], ['Rhode Island', 'RI', 2, 9], ['Massachusetts', 'MA', 2, 10],
  ['Oregon', 'OR', 3, 0], ['Nevada', 'NV', 3, 1], ['Wyoming', 'WY', 3, 2], ['South Dakota', 'SD', 3, 3], ['Iowa', 'IA', 3, 4],
  ['Indiana', 'IN', 3, 5], ['Ohio', 'OH', 3, 6], ['Pennsylvania', 'PA', 3, 7], ['New Jersey', 'NJ', 3, 8], ['Connecticut', 'CT', 3, 9],
  ['California', 'CA', 4, 0], ['Utah', 'UT', 4, 1], ['Colorado', 'CO', 4, 2], ['Nebraska', 'NE', 4, 3], ['Missouri', 'MO', 4, 4],
  ['Kentucky', 'KY', 4, 5], ['West Virginia', 'WV', 4, 6], ['Virginia', 'VA', 4, 7], ['Maryland', 'MD', 4, 8], ['Delaware', 'DE', 4, 9],
  ['Arizona', 'AZ', 5, 1], ['New Mexico', 'NM', 5, 2], ['Kansas', 'KS', 5, 3], ['Arkansas', 'AR', 5, 4], ['Tennessee', 'TN', 5, 5],
  ['North Carolina', 'NC', 5, 6], ['South Carolina', 'SC', 5, 7], ['District of Columbia', 'DC', 5, 8],
  ['Oklahoma', 'OK', 6, 3], ['Louisiana', 'LA', 6, 4], ['Mississippi', 'MS', 6, 5], ['Alabama', 'AL', 6, 6], ['Georgia', 'GA', 6, 7],
  ['Hawaii', 'HI', 7, 0], ['Texas', 'TX', 7, 3], ['Florida', 'FL', 7, 8],
];

export const US_STATES: UsState[] = T.map(([name, abbr, row, col]) => ({
  name,
  abbr,
  slug: name.toLowerCase().replace(/\s+/g, '-'),
  row,
  col,
}));

export const MAP_COLS = 11;
export const MAP_ROWS = 8;
