/**
 * SNCB project cover: a real photo of an SNCB AM08 train with a light generated overlay.
 * The train's event signals flow into a small "Incident type" card whose 12 bars stand
 * for the 12 incident classes, one picked as the prediction. Purely illustrative: it
 * shows the idea of the task, not real model output.
 */
const bars = [34, 52, 28, 90, 46, 22, 60, 38, 30, 44, 26, 40];
const PREDICTED = 3;

export default function RailwayPhotoCover({ image, alt, eager }: { image: string; alt: string; eager: boolean }) {
  return (
    <div
      role="img"
      aria-label={`${alt}, with an overlay showing its event signals feeding a prediction across 12 incident types`}
      className="relative h-full w-full overflow-hidden bg-night-900"
    >
      <img src={image} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-night-950/45" />

      {/* Event signals leaving the train and flowing to the prediction card */}
      <svg aria-hidden viewBox="0 0 165 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M44 40 C 70 30, 88 24, 108 30" fill="none" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2.2" strokeDasharray="0.1 6" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="cover-signal" />
        <path d="M50 52 C 76 46, 92 40, 108 42" fill="none" stroke="#9C8FFF" strokeWidth="2.2" strokeDasharray="0.1 6" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="cover-signal [animation-delay:-1s]" />
        <path d="M40 62 C 70 62, 90 56, 108 54" fill="none" stroke="#FF8A4C" strokeWidth="2.2" strokeDasharray="0.1 6" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="cover-signal [animation-delay:-2s]" />
      </svg>
      {[
        [27, 40],
        [30, 52],
        [24, 62],
      ].map(([left, top]) => (
        <span
          key={`${left}-${top}`}
          aria-hidden
          className="absolute h-[2.2%] min-h-[6px] w-[1.35%] min-w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_3px_rgba(255,255,255,0.35)]"
          style={{ left: `${left}%`, top: `${top}%` }}
        />
      ))}

      {/* Prediction card */}
      <div
        aria-hidden
        className="absolute right-[5%] top-1/2 w-[33%] -translate-y-1/2 rounded-[0.9rem] border border-white/60 bg-white/85 p-[2.6%] shadow-xl shadow-night-950/30 backdrop-blur-md"
      >
        <p className="font-sans text-[clamp(8px,1.5vw,13px)] font-bold uppercase tracking-[0.12em] text-ink-600">Incident type</p>
        <div className="mt-[6%] flex h-[clamp(34px,6vw,64px)] items-end gap-[3%]">
          {bars.map((height, index) => (
            <span
              key={index}
              className={`flex-1 rounded-t-[2px] ${index === PREDICTED ? 'bg-contrast-600' : 'bg-contrast-300'}`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <p className="mt-[6%] flex items-center justify-between font-sans text-[clamp(7px,1.25vw,11px)] font-semibold text-ink-700">
          <span>12 classes</span>
          <span className="text-contrast-600">predicted</span>
        </p>
      </div>
    </div>
  );
}
