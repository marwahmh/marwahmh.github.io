import { useEffect, useId, useState } from 'react';
import { Check, Pause, Play } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/navigation';

/**
 * Step-through of the four pipeline stages on the example article from the project's
 * main figure. Stage names and descriptions come from the section bullets in
 * projects.ts ("Extract: ...", "Align: ...", ...); the article, graph and evidence
 * are the same illustrative example as the main figure.
 */
const ARTICLE =
  'A trial of potential treatments for the species of virus behind the current deadly Ebola outbreak in the Democratic Republic of Congo has begun, the World Health Organization (WHO) has announced. Health Minister Dr Samuel Roger Kamba called the launch a significant step forward, offering renewed hope to patients, their families, and affected communities.';

const nodes = [
  { id: 'trial', label: 'Trial launch', type: 'ClinicalTrialLaunch', x: 10, y: 96, w: 138, h: 66, mention: 'A trial of potential treatments', tone: 'rose' },
  { id: 'outbreak', label: 'Ebola outbreak', type: 'DiseaseOutbreak', x: 243, y: 17, w: 177, h: 60, mention: 'Ebola outbreak', tone: 'sage' },
  { id: 'drc', label: 'DR Congo', type: 'Country', x: 255, y: 107, w: 165, h: 58, mention: 'Democratic Republic of Congo', tone: 'paper' },
  { id: 'who', label: 'WHO', type: 'Organization', x: 10, y: 188, w: 138, h: 56, mention: 'World Health Organization (WHO)', tone: 'paper' },
  { id: 'kamba', label: 'Samuel R. Kamba', type: 'Person', x: 242, y: 199, w: 178, h: 56, mention: 'Dr Samuel Roger Kamba', tone: 'rose' },
] as const;

const edges = [
  { id: 'about', from: 'Trial launch', label: 'about', to: 'Ebola outbreak', d: 'M148 111c39-4 62-42 95-50', lx: 197, ly: 82, evidence: 'A trial of potential treatments for the species of virus behind the current deadly Ebola outbreak' },
  { id: 'located', from: 'Trial launch', label: 'located in', to: 'DR Congo', d: 'M148 135c40 5 70 12 107 15', lx: 199, ly: 143, evidence: 'in the Democratic Republic of Congo has begun' },
  { id: 'in', from: 'Ebola outbreak', label: 'in', to: 'DR Congo', d: 'M332 77v29', lx: 341, ly: 96, evidence: 'Ebola outbreak in the Democratic Republic of Congo' },
  { id: 'announced', from: 'WHO', label: 'announced', to: 'Trial launch', d: 'M79 188v-26', lx: 89, ly: 178, evidence: 'the World Health Organization (WHO) has announced' },
  { id: 'commented', from: 'Samuel R. Kamba', label: 'commented on', to: 'Trial launch', d: 'M242 207c-39-11-63-28-95-61', lx: 190, ly: 193, evidence: 'Health Minister Dr Samuel Roger Kamba called the launch a significant step forward' },
] as const;

const toneFill = { rose: ['#F0B8B8', 0.34, '#C75F71'], sage: ['#A2AE9D', 0.42, '#6B7F69'], paper: ['#F7EFEC', 1, '#376966'] } as const;

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function splitBullet(bullet: string) {
  const at = bullet.indexOf(':');
  return at > 0 ? { label: bullet.slice(0, at), text: capitalise(bullet.slice(at + 1).trim()) } : { label: bullet, text: '' };
}

/** Renders the article with the given phrases highlighted. */
function Highlighted({ phrases, strong }: { phrases: string[]; strong: boolean }) {
  const ranges = phrases
    .map((phrase) => ({ start: ARTICLE.indexOf(phrase), end: ARTICLE.indexOf(phrase) + phrase.length }))
    .filter((r) => r.start >= 0)
    .sort((a, b) => a.start - b.start);
  const parts: { text: string; mark: boolean }[] = [];
  let cursor = 0;
  for (const r of ranges) {
    if (r.start < cursor) continue;
    if (r.start > cursor) parts.push({ text: ARTICLE.slice(cursor, r.start), mark: false });
    parts.push({ text: ARTICLE.slice(r.start, r.end), mark: true });
    cursor = r.end;
  }
  parts.push({ text: ARTICLE.slice(cursor), mark: false });
  return (
    <>
      {parts.map((part, index) =>
        part.mark ? (
          <mark
            key={index}
            className={`rounded px-0.5 text-ink-900 transition-colors ${strong ? 'bg-contrast-300' : 'bg-accent-300/60'}`}
          >
            {part.text}
          </mark>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  );
}

export default function KnowledgeGraphWalkthrough({ bullets }: { bullets: string[] }) {
  const stages = bullets.map(splitBullet);
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [edge, setEdge] = useState<string>(edges[0].id);
  const baseId = useId();

  useEffect(() => {
    if (!playing) return;
    if (stage >= stages.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStage((s) => s + 1), prefersReducedMotion() ? 4500 : 3200);
    return () => window.clearTimeout(timer);
  }, [playing, stage, stages.length]);

  const name = stages[stage]?.label.toLowerCase() ?? '';
  const showTypes = name !== 'extract';
  const grounding = name === 'ground';
  const consolidating = name === 'consolidate';
  const activeEdge = edges.find((e) => e.id === edge) ?? edges[0];
  const phrases = grounding ? [activeEdge.evidence] : nodes.map((n) => n.mention);

  return (
    <div className="mt-4 rounded-2xl border border-paper-200 bg-white p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Pipeline stages" className="flex flex-wrap gap-1.5">
          {stages.map((s, index) => (
            <button
              key={s.label}
              id={`${baseId}-tab-${index}`}
              role="tab"
              type="button"
              aria-selected={stage === index}
              aria-controls={`${baseId}-panel`}
              tabIndex={stage === index ? 0 : -1}
              onClick={() => {
                setStage(index);
                setPlaying(false);
              }}
              onKeyDown={(event) => {
                const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
                if (!step) return;
                event.preventDefault();
                const next = (stage + step + stages.length) % stages.length;
                setStage(next);
                setPlaying(false);
                document.getElementById(`${baseId}-tab-${next}`)?.focus();
              }}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${
                stage === index
                  ? 'border-contrast-600 bg-contrast-600 text-paper-50'
                  : 'border-paper-300 bg-paper-50 text-ink-700 hover:border-contrast-600 hover:text-contrast-700'
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${
                  stage === index ? 'bg-paper-50/20' : 'bg-paper-200'
                }`}
              >
                {index + 1}
              </span>
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            if (stage >= stages.length - 1) setStage(0);
            setPlaying((p) => !p);
          }}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-accent-600 hover:text-accent-700"
        >
          {playing ? <Pause aria-hidden="true" className="h-4 w-4" /> : <Play aria-hidden="true" className="h-4 w-4" />}
          {playing ? 'Pause' : 'Play all'}
        </button>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${stage}`}
        className="mt-4"
      >
        <p className="min-h-[3rem] text-sm leading-relaxed text-ink-700" aria-live="polite">
          <span className="font-semibold text-ink-900">{stages[stage]?.label}. </span>
          {stages[stage]?.text}
        </p>

        <div className="mt-4 grid items-center gap-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)]">
          <div className="rounded-xl border border-paper-200 bg-paper-50 p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-700">Article excerpt</p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-700">
              <Highlighted phrases={phrases} strong={grounding} />
            </p>
          </div>

          <div className="rounded-xl border border-paper-200 bg-paper-50">
            <svg viewBox="0 0 430 270" className="h-auto w-full" role="img" aria-label={`Knowledge graph at the ${stages[stage]?.label} stage`}>
              <defs>
                <marker id={`${baseId}-arrow`} markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                  <path d="M0 0 8 4 0 8z" fill="#376966" />
                </marker>
              </defs>
              {edges.map((e) => {
                const active = grounding && e.id === activeEdge.id;
                return (
                  <g key={e.id} className="transition-opacity duration-300" opacity={grounding && !active ? 0.35 : 1}>
                    <path
                      d={e.d}
                      fill="none"
                      stroke="#376966"
                      strokeWidth={active ? 3 : 2}
                      strokeDasharray={grounding ? undefined : '5 4'}
                      markerEnd={`url(#${baseId}-arrow)`}
                    />
                    <text x={e.lx} y={e.ly} textAnchor="middle" fill="#2D5553" fontSize="10" fontWeight={active ? 700 : 400}>
                      {e.label}
                    </text>
                  </g>
                );
              })}
              {nodes.map((n) => {
                const [fill, opacity, stroke] = toneFill[n.tone];
                const cx = n.x + n.w / 2;
                return (
                  <g key={n.id}>
                    <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="12" fill={fill} fillOpacity={opacity} stroke={stroke} strokeWidth={consolidating ? 2 : 1} />
                    <text x={cx} y={showTypes ? n.y + n.h / 2 - 3 : n.y + n.h / 2 + 5} textAnchor="middle" fill="#30261f" fontSize="13" fontWeight="700">
                      {n.label}
                    </text>
                    {showTypes && (
                      <text x={cx} y={n.y + n.h / 2 + 15} textAnchor="middle" fill={consolidating ? '#783244' : '#54463A'} fontSize="10" fontWeight={consolidating ? 700 : 400}>
                        {n.type}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {grounding && (
          <div className="mt-4">
            <p className="text-xs font-semibold text-ink-600">Choose a fact to see the sentence that supports it:</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {edges.map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    aria-pressed={e.id === activeEdge.id}
                    onClick={() => setEdge(e.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                      e.id === activeEdge.id
                        ? 'border-contrast-600 bg-contrast-300/40 text-ink-900'
                        : 'border-paper-300 bg-paper-50 text-ink-700 hover:border-contrast-600'
                    }`}
                  >
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-contrast-600" />
                    {e.from} · {e.label} · {e.to}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <p className="mt-4 text-xs text-ink-600">Illustration of the four stages on the example article from the main figure.</p>
    </div>
  );
}
