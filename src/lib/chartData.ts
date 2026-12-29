import type { ProjectSection } from '@/data/projects';

type Table = NonNullable<ProjectSection['table']>;

/** Numbers like "87.4%", "10,310", "7,750x", "0.08 ms", "26.6M", "0.656". Anything else is not chartable. */
export function parseValue(cell: string): number | null {
  const match = cell.trim().match(/^(-?[\d,]*\.?\d+)\s*(%|x|ms|M)?$/);
  if (!match) return null;
  const value = Number(match[1].replace(/,/g, ''));
  return Number.isFinite(value) ? value : null;
}

/** Columns (after the first) where every row holds a plain number. */
export function chartableColumns(table: Table) {
  return table.columns
    .map((name, index) => ({ name, index }))
    .filter(({ index }) => index > 0 && table.rows.every((row) => parseValue(row[index]) !== null));
}
