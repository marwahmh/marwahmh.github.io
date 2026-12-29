import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * SNCB project cover: a real photo of an SNCB AM08 train with a generated overlay that
 * reads left to right. Sensor points on the train feed a sequence of event-log codes,
 * which lead to one incident class out of 12. The codes are placeholders that
 * illustrate the task, not real SNCB data.
 */
const LOG = ['308', '144', '308', '517', '92', '211'];
const CLASSES = 12;
const PREDICTED = 6;

/** Sensor points on the train (percent of the image) and the log box each one feeds. */
const SENSORS = [
  { x: 25, y: 31, box: 0 },
  { x: 20, y: 57, box: 1 },
  { x: 47, y: 42, box: 3 },
  { x: 63, y: 27, box: 4 },
];

export default function RailwayPhotoCover({ image, alt, eager }: { image: string; alt: string; eager: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const boxes = useRef<(HTMLSpanElement | null)[]>([]);
  // Top-centre of each log box, in percent of the frame, measured so lines land on the boxes.
  const [targets, setTargets] = useState<{ x: number; y: number }[]>([]);

  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => {
      const f = el.getBoundingClientRect();
      if (!f.width || !f.height) return;
      setTargets(
        boxes.current.map((b) => {
          const r = b?.getBoundingClientRect();
          return r ? { x: ((r.left + r.width / 2 - f.left) / f.width) * 100, y: ((r.top - f.top) / f.height) * 100 } : { x: 0, y: 0 };
        }),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frame}
      role="img"
      aria-label={`${alt}, with sensor points on the train feeding a sequence of event-log codes that leads to one incident type out of 12`}
      className="relative h-full w-full overflow-hidden bg-night-900 [container-type:inline-size]"
    >
      <img src={image} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-night-950/85 via-night-950/45 to-transparent" />

      {/* Lines from sensors on the train down to the log boxes */}
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {SENSORS.map((s) => {
          const target = targets[s.box];
          if (!target) return null;
          const bx = target.x;
          const by = target.y;
          const midY = (s.y + by) / 2;
          return (
            <path
              key={`${s.x}-${s.y}`}
              d={`M${s.x} ${s.y} C ${s.x} ${midY}, ${bx} ${midY}, ${bx} ${by}`}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="1.4"
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      {SENSORS.map((s) => (
        <span
          key={`dot-${s.x}-${s.y}`}
          aria-hidden
          className="absolute h-[max(8px,1.6cqw)] w-[max(8px,1.6cqw)] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-accent-400 shadow-[0_0_0_4px_rgba(255,138,76,0.25)]"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
        />
      ))}

      <div aria-hidden className="absolute inset-x-[4%] bottom-[6%] flex items-end gap-[2.2cqw]">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-[1cqw]">
            {LOG.map((code, index) => (
              <span
                key={index}
                ref={(node) => {
                  boxes.current[index] = node;
                }}
                className="flex h-[max(18px,5.4cqw)] min-w-0 flex-1 items-center justify-center rounded-[max(4px,0.9cqw)] border border-ink-900/10 bg-[#F3F2EF] font-mono text-[max(8px,2.2cqw)] font-semibold text-ink-900 shadow-sm"
              >
                {code}
              </span>
            ))}
            <span className="font-mono text-[max(8px,2.2cqw)] font-bold text-white/80">…</span>
          </div>
          <p className="mt-[1cqw] font-sans text-[max(7px,1.7cqw)] font-bold uppercase tracking-[0.14em] text-paper-200">Event log</p>
        </div>

        <ArrowRight className="mb-[4cqw] h-[max(14px,4cqw)] w-[max(14px,4cqw)] shrink-0 text-accent-400" strokeWidth={2.5} />

        <div className="shrink-0 rounded-[max(6px,1.2cqw)] border border-white/40 bg-[#FBFAF8] p-[1.4cqw] shadow-lg">
          <p className="font-sans text-[max(8px,1.9cqw)] font-bold uppercase tracking-[0.12em] text-ink-700">Incident type</p>
          <div className="mt-[1cqw] grid grid-cols-6 gap-[0.6cqw]">
            {Array.from({ length: CLASSES }, (_, index) => (
              <span
                key={index}
                className={`h-[max(7px,2cqw)] w-[max(7px,2cqw)] rounded-[2px] ${index === PREDICTED ? 'bg-accent-500 ring-2 ring-accent-300' : 'bg-paper-200'}`}
              />
            ))}
          </div>
          <p className="mt-[1cqw] font-sans text-[max(7px,1.7cqw)] font-semibold text-accent-700">1 of 12</p>
        </div>
      </div>
    </div>
  );
}
