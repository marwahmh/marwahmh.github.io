import { useState } from 'react';
import type { ProjectSection } from '@/data/projects';
import { chartableColumns, parseValue } from '@/lib/chartData';

type Table = NonNullable<ProjectSection['table']>;

function defaultColumn(table: Table, columns: { name: string; index: number }[]) {
  const percent = columns.find(({ index }) => table.rows.every((row) => row[index].trim().endsWith('%')));
  const ratio = columns.find(({ index }) => table.rows.every((row) => row[index].trim().endsWith('x')));
  return (percent ?? ratio ?? columns[0]).index;
}

const BEST = '#1A7069';
const REST = '#5FA39B';

/** Horizontal bar chart of one table column at a time, with a metric switch when there are several. */
export default function ResultsChart({ table, heading }: { table: Table; heading: string }) {
  const columns = chartableColumns(table);
  const [column, setColumn] = useState(() => defaultColumn(table, columns));
  const [hovered, setHovered] = useState<number | null>(null);

  const values = table.rows.map((row) => parseValue(row[column]) ?? 0);
  const max = Math.max(...values);
  const lowerIsBetter = table.lowerIsBetter?.includes(table.columns[column]) ?? false;

  return (
    <div className="rounded-xl border border-paper-200 bg-white p-4 sm:p-5">
      {columns.length > 1 && (
        <div role="group" aria-label={`${heading}: metric to chart`} className="mb-4 flex flex-wrap gap-1.5">
          {columns.map(({ name, index }) => (
            <button
              key={name}
              type="button"
              aria-pressed={column === index}
              onClick={() => setColumn(index)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                column === index
                  ? 'border-contrast-600 bg-contrast-600 text-paper-50'
                  : 'border-paper-300 bg-paper-50 text-ink-700 hover:border-contrast-600 hover:text-contrast-700'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      <p aria-hidden="true" className="mb-3 text-xs font-semibold text-ink-600">
        {table.columns[column]}
        {lowerIsBetter && <span className="font-normal"> · lower is better</span>}
      </p>

      <ul aria-hidden="true" className="space-y-2.5">
        {table.rows.map((row, rowIndex) => {
          const isBest = rowIndex === table.highlightRow;
          const width = max > 0 ? Math.max((values[rowIndex] / max) * 100, 0.6) : 0;
          const others = table.columns
            .map((name, index) => ({ name, value: row[index] }))
            .filter((_, index) => index > 0 && index !== column);
          return (
            <li
              key={row[0]}
              className="relative grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]"
              onMouseEnter={() => setHovered(rowIndex)}
              onMouseLeave={() => setHovered(null)}
            >
              <span className={`text-[13px] leading-snug ${isBest ? 'font-semibold text-ink-900' : 'text-ink-600'}`}>
                {row[0]}
              </span>
              <span className="flex min-w-0 items-center gap-2">
                <span
                  className="h-5 shrink-0 rounded-r transition-[width] duration-500 ease-out"
                  style={{ width: `calc(${width}% - 4.5rem)`, minWidth: '3px', background: isBest ? BEST : REST }}
                />
                <span className={`shrink-0 text-[13px] tabular-nums ${isBest ? 'font-semibold text-ink-900' : 'text-ink-700'}`}>
                  {row[column]}
                </span>
              </span>
              {hovered === rowIndex && others.length > 0 && (
                <span className="pointer-events-none absolute right-0 top-full z-10 mt-1 rounded-lg border border-paper-200 bg-white px-3 py-2 text-xs text-ink-700 shadow-lg">
                  <span className="block font-semibold text-ink-900">{row[0]}</span>
                  {others.map((other) => (
                    <span key={other.name} className="block tabular-nums">
                      {other.name}: {other.value}
                    </span>
                  ))}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
