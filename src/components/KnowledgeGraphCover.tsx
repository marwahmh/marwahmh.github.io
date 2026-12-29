import { useId } from 'react';

/**
 * Cover for the knowledge graph thesis project: a news article flows through the four
 * pipeline stages into a typed knowledge graph whose facts are checked against the text.
 * Generic and illustrative: no specific article or entities.
 */
const INK = '#0E0E14';
const MUTED = '#63636F';
const TEAL = '#1A7069';
const VIOLET = '#5B4BD6';
const ORANGE = '#E2672A';

type Node = { id: string; label: string; type: string; x: number; y: number; w: number; tone: string };

const nodes: Node[] = [
  { id: 'trial', label: 'Event', type: 'new term', x: 462, y: 214, w: 112, tone: VIOLET },
  { id: 'outbreak', label: 'Event', type: 'schema:Event', x: 632, y: 96, w: 112, tone: VIOLET },
  { id: 'drc', label: 'Place', type: 'schema:Country', x: 646, y: 230, w: 112, tone: TEAL },
  { id: 'who', label: 'Organisation', type: 'schema:Organization', x: 438, y: 340, w: 128, tone: TEAL },
  { id: 'kamba', label: 'Person', type: 'schema:Person', x: 628, y: 344, w: 112, tone: TEAL },
  { id: 'claim', label: 'Claim', type: 'schema:Claim', x: 452, y: 82, w: 112, tone: ORANGE },
];

const edges = [
  { from: 'trial', to: 'outbreak', label: 'about', checked: true },
  { from: 'trial', to: 'drc', label: 'location', checked: true },
  { from: 'outbreak', to: 'drc', label: 'in', checked: false },
  { from: 'who', to: 'trial', label: 'announced', checked: true },
  { from: 'kamba', to: 'trial', label: 'said', checked: false },
  { from: 'claim', to: 'trial', label: 'about', checked: true },
];

const stages = ['Extract', 'Align', 'Consolidate', 'Ground'];

const byId = (id: string) => nodes.find((n) => n.id === id)!;

export default function KnowledgeGraphCover() {
  const id = useId().replace(/:/g, '');
  const arrow = `${id}-arrow`;
  const dots = `${id}-dots`;

  return (
    <svg
      viewBox="0 0 720 436"
      role="img"
      aria-label="A news article passes through four stages (extract, align, consolidate, ground) and becomes a knowledge graph of events, a claim, an organisation, a person and a place, typed with schema.org or new terms, with facts checked against the text"
      className="h-full w-full bg-white"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id={dots} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill="#E1E1E8" />
        </pattern>
        <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" fill="#9A9AA8" />
        </marker>
      </defs>

      <rect width="720" height="436" fill="#FFFFFF" />
      <rect x="360" y="20" width="350" height="396" rx="20" fill={`url(#${dots})`} />

      {/* Source article */}
      <g>
        <rect x="20" y="40" width="206" height="356" rx="16" fill="#F6F6F8" stroke="#E1E1E8" />
        <text x="40" y="70" fill={ORANGE} fontSize="10" fontWeight="700" letterSpacing="1.6" className="font-sans">NEWS ARTICLE</text>
        <rect x="40" y="86" width="160" height="11" rx="5.5" fill="#383844" />
        <rect x="40" y="105" width="118" height="11" rx="5.5" fill="#383844" />
        {[
          [140, 166, null],
          [158, 150, { x: 92, w: 70, c: VIOLET }],
          [176, 160, { x: 40, w: 60, c: VIOLET }],
          [194, 140, { x: 118, w: 62, c: TEAL }],
          [212, 164, { x: 40, w: 46, c: TEAL }],
          [230, 150, null],
          [248, 158, { x: 64, w: 84, c: TEAL }],
          [266, 132, { x: 40, w: 70, c: ORANGE }],
          [284, 156, null],
          [302, 120, null],
        ].map(([y, w, hl]) => {
          const h = hl as { x: number; w: number; c: string } | null;
          return (
            <g key={y as number}>
              <rect x="40" y={y as number} width={w as number} height="7" rx="3.5" fill="#D9D9E2" />
              {h && <rect x={h.x} y={(y as number) - 1.5} width={h.w} height="10" rx="5" fill={h.c} fillOpacity="0.28" />}
            </g>
          );
        })}
        <g className="font-sans" fontSize="9.5" fill={MUTED}>
          <circle cx="44" cy="336" r="4" fill={VIOLET} fillOpacity="0.5" />
          <text x="54" y="339">events</text>
          <circle cx="104" cy="336" r="4" fill={TEAL} fillOpacity="0.5" />
          <text x="114" y="339">entities</text>
          <circle cx="44" cy="356" r="4" fill={ORANGE} fillOpacity="0.5" />
          <text x="54" y="359">claims</text>
        </g>
      </g>

      {/* Article to pipeline */}
      <path d="M228 218 H 246" stroke="#9A9AA8" strokeWidth="1.6" markerEnd={`url(#${arrow})`} />

      {/* Pipeline stages */}
      <g className="font-sans">
        <line x1="266" y1="104" x2="266" y2="332" stroke="#CACAD6" strokeWidth="2" />
        {stages.map((stage, i) => {
          const y = 104 + i * 76;
          return (
            <g key={stage}>
              <circle cx="266" cy={y} r="15" fill={i === 3 ? TEAL : INK} />
              <text x="266" y={y + 4.5} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">{i + 1}</text>
              <text x="288" y={y + 4.5} fill={INK} fontSize="12.5" fontWeight="700">{stage}</text>
            </g>
          );
        })}
      </g>

      {/* Pipeline to graph */}
      <path d="M352 218 H 372" stroke="#9A9AA8" strokeWidth="1.6" markerEnd={`url(#${arrow})`} />

      {/* Knowledge graph edges */}
      <g className="font-sans">
        {edges.map((e) => {
          const a = byId(e.from);
          const b = byId(e.to);
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          return (
            <g key={`${e.from}-${e.to}`}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#B9B9C6" strokeWidth="1.6" />
              {(() => {
                const textW = e.label.length * 5.4;
                const pillW = textW + (e.checked ? 30 : 16);
                const left = mx - pillW / 2;
                return (
                  <>
                    <rect x={left} y={my - 9} width={pillW} height="18" rx="9" fill="#FFFFFF" stroke="#E1E1E8" />
                    <text x={left + 8} y={my + 3.5} fill={MUTED} fontSize="9.5" fontWeight="600">{e.label}</text>
                    {e.checked && (
                      <g>
                        <circle cx={left + pillW - 11} cy={my} r="6" fill={TEAL} />
                        <path d={`M${left + pillW - 14} ${my} l2 2.2 l4 -4.4`} fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </g>
                    )}
                  </>
                );
              })()}
            </g>
          );
        })}
      </g>

      {/* Knowledge graph nodes */}
      <g className="font-sans">
        {nodes.map((n) => (
          <g key={n.id}>
            <rect x={n.x - n.w / 2} y={n.y - 22} width={n.w} height="44" rx="12" fill="#FFFFFF" stroke={n.tone} strokeWidth="1.8" />
            <rect x={n.x - n.w / 2} y={n.y - 22} width="5" height="44" rx="2.5" fill={n.tone} />
            <text x={n.x + 2} y={n.y - 3} textAnchor="middle" fill={INK} fontSize="12" fontWeight="700">{n.label}</text>
            <text x={n.x + 2} y={n.y + 12} textAnchor="middle" fill={n.tone} fontSize="9" fontWeight="600" className="font-mono">{n.type}</text>
          </g>
        ))}
      </g>

      {/* Legend */}
      <g className="font-sans" fontSize="9.5" fill={MUTED}>
        <circle cx="384" cy="398" r="6" fill={TEAL} />
        <path d="M381 398 l2 2.2 l4 -4.4" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="396" y="401">fact grounded in the article</text>
        <text x="560" y="401" className="font-mono" fill={VIOLET}>schema.org</text>
        <text x="624" y="401">aligned types</text>
      </g>
    </svg>
  );
}
