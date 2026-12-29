import { useId } from 'react';

/**
 * Cover illustration for the SNCB railway project: a train whose event signals
 * rise as three streams (the three approaches) and meet in one glow (the predicted
 * incident type). Decorative; the project text carries the detail.
 */
export default function RailwayCover() {
  const id = useId().replace(/:/g, '');
  const g = (name: string) => `${id}-${name}`;

  return (
    <svg viewBox="0 0 720 436" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a train whose signals rise as three streams that meet in a single glow" className="h-full w-full">
      <defs>
        <linearGradient id={g('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.7" stopColor="#F4F2FF" />
          <stop offset="1" stopColor="#FFEDE2" />
        </linearGradient>
        <radialGradient id={g('sun')} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFC9A3" />
          <stop offset="0.5" stopColor="#FFB27D" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FF8A4C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g('glow')} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#7462F2" />
          <stop offset="0.3" stopColor="#9C8FFF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#D9D4FF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={g('train')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E1E1E8" />
        </linearGradient>
        <filter id={g('soft')} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      {/* Light sky and soft sun */}
      <rect width="720" height="436" fill={`url(#${g('sky')})`} />
      {[
        [60, 40], [130, 92], [210, 30], [300, 70], [395, 26], [470, 88], [540, 46], [655, 30], [690, 110], [30, 140],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#B9AFFF" opacity="0.35" />
      ))}
      <circle cx="160" cy="300" r="120" fill={`url(#${g('sun')})`} />

      {/* Layered hills */}
      <path d="M0 300 C 90 250, 170 270, 250 255 S 420 220, 520 250 S 660 230, 720 245 V 436 H 0 Z" fill="#E6E2FF" />
      <path d="M0 330 C 110 300, 200 318, 300 300 S 470 280, 560 305 S 680 292, 720 300 V 436 H 0 Z" fill="#D3CCFA" />
      <path d="M0 360 C 140 345, 260 352, 380 342 S 600 338, 720 348 V 436 H 0 Z" fill="#BFB5F3" />

      {/* Signal streams rising from the train and meeting in one glow */}
      <g fill="none" strokeLinecap="round" strokeWidth="3.2">
        <path className="rail-stream" d="M290 338 C 300 250, 420 230, 560 120" stroke="#0F9C90" />
        <path className="rail-stream [animation-delay:-1.2s]" d="M360 338 C 380 260, 470 220, 560 120" stroke="#5B4BD6" />
        <path className="rail-stream [animation-delay:-2.4s]" d="M430 338 C 470 270, 520 210, 560 120" stroke="#E2672A" />
      </g>
      <circle cx="560" cy="120" r="46" fill={`url(#${g('glow')})`} />
      <circle cx="560" cy="120" r="10" fill="#5B4BD6" stroke="#FFFFFF" strokeWidth="3" />

      {/* Track */}
      <rect x="0" y="386" width="720" height="6" fill="#383844" />
      <g fill="#383844" opacity="0.45">
        {Array.from({ length: 24 }, (_, i) => (
          <rect key={i} x={i * 31} y="392" width="16" height="5" rx="1" />
        ))}
      </g>

      {/* Train */}
      <g>
        <path d="M150 384 H 520 C 560 384, 588 372, 598 352 L 606 336 C 612 322, 604 312, 588 312 H 168 C 156 312, 150 320, 150 332 Z" fill={`url(#${g('train')})`} stroke="#CACAD6" strokeWidth="1.5" />
        <path d="M150 360 H 598" stroke="#FF8A4C" strokeWidth="6" />
        <path d="M150 368 H 594" stroke="#5B4BD6" strokeWidth="3" />
        <g fill="#24243E">
          {[176, 236, 296, 356, 416, 476].map((x) => (
            <rect key={x} x={x} y="322" width="44" height="22" rx="5" />
          ))}
          <path d="M532 322 H 578 C 588 322, 594 330, 590 338 L 586 344 H 532 Z" />
        </g>
        <g fill="#FFFFFF" opacity="0.18">
          {[176, 236, 296, 356, 416, 476].map((x) => (
            <rect key={x} x={x + 4} y="325" width="14" height="6" rx="2" />
          ))}
        </g>
        <circle cx="596" cy="352" r="3.5" fill="#FFE3B0" />
        <circle cx="596" cy="352" r="10" fill="#FFE3B0" opacity="0.35" filter={`url(#${g('soft')})`} />
        <g fill="#0E0E14">
          {[200, 250, 430, 480].map((x) => (
            <circle key={x} cx={x} cy="386" r="7" />
          ))}
        </g>
      </g>

      {/* Motion lines behind the train */}
      <g stroke="#9C8FFF" strokeLinecap="round" opacity="0.6" strokeWidth="2.4">
        <path d="M60 330 H 128" />
        <path d="M84 348 H 136" />
        <path d="M48 366 H 120" />
      </g>
    </svg>
  );
}
