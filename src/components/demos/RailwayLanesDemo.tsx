import { useId, useState } from 'react';
import RailwayApproachesDiagram from '@/components/RailwayApproachesDiagram';

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** Pick one of the three approaches to highlight it in the diagram and read how it works. */
export default function RailwayLanesDemo({ bullets }: { bullets: string[] }) {
  const lanes = bullets.map((bullet) => {
    const at = bullet.indexOf(':');
    return at > 0 ? { label: bullet.slice(0, at), text: capitalise(bullet.slice(at + 1).trim()) } : { label: bullet, text: '' };
  });
  const [active, setActive] = useState(0);
  const baseId = useId();

  return (
    <div className="mt-4 rounded-2xl border border-paper-200 bg-white p-4 sm:p-6">
      <div role="tablist" aria-label="Modelling approaches" className="flex flex-wrap gap-1.5">
        {lanes.map((lane, index) => (
          <button
            key={lane.label}
            id={`${baseId}-tab-${index}`}
            role="tab"
            type="button"
            aria-selected={active === index}
            aria-controls={`${baseId}-panel`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onMouseEnter={() => setActive(index)}
            onKeyDown={(event) => {
              const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
              if (!step) return;
              event.preventDefault();
              const next = (active + step + lanes.length) % lanes.length;
              setActive(next);
              document.getElementById(`${baseId}-tab-${next}`)?.focus();
            }}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${
              active === index
                ? 'border-contrast-600 bg-contrast-600 text-paper-50'
                : 'border-paper-300 bg-paper-50 text-ink-700 hover:border-contrast-600 hover:text-contrast-700'
            }`}
          >
            <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${active === index ? 'bg-paper-50/20' : 'bg-paper-200'}`}>
              {index + 1}
            </span>
            {lane.label}
          </button>
        ))}
      </div>
      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${active}`}>
        <p className="mt-4 min-h-[3rem] text-sm leading-relaxed text-ink-700">{lanes[active]?.text}</p>
        <div className="mt-3 overflow-hidden rounded-xl border border-paper-200">
          <RailwayApproachesDiagram active={active} />
        </div>
      </div>
    </div>
  );
}
