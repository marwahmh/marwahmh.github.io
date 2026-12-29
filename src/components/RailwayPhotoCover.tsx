import { ArrowRight } from 'lucide-react';

/**
 * SNCB project cover: a real photo of an SNCB AM08 train with a generated strip on top
 * that reads left to right: a sequence of event-log codes, an arrow, and one incident
 * class picked out of 12. The codes are placeholders that illustrate the task, not
 * real SNCB data.
 */
const LOG = ['308', '144', '308', '517', '92', '211'];
const CLASSES = 12;
const PREDICTED = 6;

export default function RailwayPhotoCover({ image, alt, eager }: { image: string; alt: string; eager: boolean }) {
  return (
    <div
      role="img"
      aria-label={`${alt}, with a sequence of event-log codes leading to one incident type out of 12`}
      className="relative h-full w-full overflow-hidden bg-night-900 [container-type:inline-size]"
    >
      <img src={image} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-night-950/90 via-night-950/55 to-transparent" />

      <div aria-hidden className="absolute inset-x-[4%] bottom-[7%] flex items-end gap-[2.2cqw]">
        <div className="min-w-0 flex-1">
          <p className="font-sans text-[max(8px,2cqw)] font-bold uppercase tracking-[0.14em] text-paper-200">Event log</p>
          <div className="mt-[1.2cqw] flex items-center gap-[1cqw]">
            {LOG.map((code, index) => (
              <span
                key={index}
                className="cover-log flex h-[max(18px,5.4cqw)] min-w-0 flex-1 items-center justify-center rounded-[max(4px,0.9cqw)] border border-white/25 bg-white/90 font-mono text-[max(8px,2.2cqw)] font-semibold text-ink-900 shadow-sm"
                style={{ animationDelay: `${index * 0.35}s` }}
              >
                {code}
              </span>
            ))}
            <span className="font-mono text-[max(8px,2.2cqw)] font-bold text-white/80">…</span>
          </div>
        </div>

        <ArrowRight className="mb-[1.2cqw] h-[max(14px,4cqw)] w-[max(14px,4cqw)] shrink-0 text-accent-400" strokeWidth={2.5} />

        <div className="shrink-0 rounded-[max(6px,1.2cqw)] border border-white/40 bg-white/95 p-[1.4cqw] shadow-lg">
          <p className="font-sans text-[max(8px,1.9cqw)] font-bold uppercase tracking-[0.12em] text-ink-700">Incident type</p>
          <div className="mt-[1cqw] grid grid-cols-6 gap-[0.6cqw]">
            {Array.from({ length: CLASSES }, (_, index) => (
              <span
                key={index}
                className={`h-[max(7px,2cqw)] w-[max(7px,2cqw)] rounded-[2px] ${index === PREDICTED ? 'bg-contrast-600 ring-2 ring-contrast-300' : 'bg-paper-200'}`}
              />
            ))}
          </div>
          <p className="mt-[1cqw] font-sans text-[max(7px,1.7cqw)] font-semibold text-contrast-600">1 of 12</p>
        </div>
      </div>
    </div>
  );
}
