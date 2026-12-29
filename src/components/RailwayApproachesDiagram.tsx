import { useId } from 'react';

/**
 * The three modelling approaches of the SNCB railway project, drawn as parallel lanes:
 * the same event sequences feed each approach, and all three predict the incident type.
 * Wording follows the project's own description in src/data/projects.ts.
 */
const lanes = [
  { title: 'Text mining', detail: 'Codes as words, sequences as documents', model: 'Random forest' },
  { title: 'Frequent pattern scoring', detail: 'Frequent subsequences per incident type', model: 'PrefixSpan + scoring' },
  { title: 'Sequence modelling', detail: 'Ordered events, hour by hour', model: 'LSTM' },
];

const laneStyles = [
  { fill: '#C3D7D5', fillOpacity: 0.45, stroke: '#376966', badge: '#376966' },
  { fill: '#A2AE9D', fillOpacity: 0.3, stroke: '#6B7F69', badge: '#5E6F5C' },
  { fill: '#F0B8B8', fillOpacity: 0.3, stroke: '#C75F71', badge: '#963d51' },
];

const LANE_X = 200;
const LANE_W = 320;
const LANE_H = 104;
const laneTops = [24, 166, 308];
const MID_Y = 218;

export default function RailwayApproachesDiagram({ active = null }: { active?: number | null } = {}) {
  const markerId = `rail-arrow-${useId().replace(/:/g, '')}`;

  return (
    <svg
      viewBox="0 0 720 436"
      role="img"
      aria-label="The same train event sequences feed three parallel approaches: text mining with a random forest, frequent pattern scoring with PrefixSpan, and an LSTM on ordered events. Each predicts the incident type, and the three are compared on F1-score."
      className="h-full w-full bg-white font-sans"
    >
      <defs>
        <marker id={markerId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" fill="#54463A" />
        </marker>
      </defs>

      {/* Input */}
      <rect x="16" y="148" width="140" height="140" rx="14" fill="#F7EFEC" stroke="#54463A" strokeWidth="1.5" />
      <text x="86" y="196" textAnchor="middle" fill="#30261f" fontSize="19" fontWeight="700">Train event</text>
      <text x="86" y="220" textAnchor="middle" fill="#30261f" fontSize="19" fontWeight="700">sequences</text>
      <text x="86" y="248" textAnchor="middle" fill="#54463A" fontSize="13">codes logged around</text>
      <text x="86" y="266" textAnchor="middle" fill="#54463A" fontSize="13">each incident</text>

      {/* Fan out and converge */}
      {laneTops.map((top) => {
        const y = top + LANE_H / 2;
        return (
          <g key={top} fill="none" stroke="#54463A" strokeWidth="1.6">
            <path d={`M156 ${MID_Y} C 178 ${MID_Y}, 176 ${y}, ${LANE_X - 2} ${y}`} markerEnd={`url(#${markerId})`} />
            <path d={`M${LANE_X + LANE_W} ${y} C 544 ${y}, 542 ${MID_Y}, 562 ${MID_Y}`} markerEnd={`url(#${markerId})`} />
          </g>
        );
      })}

      {/* Approaches */}
      {lanes.map((lane, index) => {
        const top = laneTops[index];
        const style = laneStyles[index];
        const chipWidth = lane.model.length * 7.4 + 22;
        return (
          <g
            key={lane.title}
            opacity={active === null || active === index ? 1 : 0.35}
            style={{ transition: 'opacity 250ms ease' }}
          >
            <rect
              x={LANE_X}
              y={top}
              width={LANE_W}
              height={LANE_H}
              rx="14"
              fill={style.fill}
              fillOpacity={style.fillOpacity}
              stroke={style.stroke}
              strokeWidth={active === index ? 3 : 1.5}
            />
            <circle cx="236" cy={top + 30} r="13" fill={style.badge} />
            <text x="236" y={top + 35} textAnchor="middle" fill="#FCF7F5" fontSize="14" fontWeight="700">
              {index + 1}
            </text>
            <text x="258" y={top + 37} fill="#30261f" fontSize="20" fontWeight="700">{lane.title}</text>
            <text x="222" y={top + 64} fill="#44372e" fontSize="14">{lane.detail}</text>
            <rect x="222" y={top + 74} width={chipWidth} height="22" rx="11" fill="#FFFFFF" stroke={style.stroke} />
            <text x={222 + chipWidth / 2} y={top + 89.5} textAnchor="middle" fill="#30261f" fontSize="13" fontWeight="600">
              {lane.model}
            </text>
          </g>
        );
      })}

      {/* Output */}
      <rect x="564" y="148" width="140" height="140" rx="14" fill="#30261f" />
      <text x="634" y="196" textAnchor="middle" fill="#FCF7F5" fontSize="18" fontWeight="700">Predicted</text>
      <text x="634" y="219" textAnchor="middle" fill="#FCF7F5" fontSize="18" fontWeight="700">incident type</text>
      <text x="634" y="248" textAnchor="middle" fill="#EADDD8" fontSize="13">approaches compared</text>
      <text x="634" y="266" textAnchor="middle" fill="#EADDD8" fontSize="13">on F1-score</text>
    </svg>
  );
}
