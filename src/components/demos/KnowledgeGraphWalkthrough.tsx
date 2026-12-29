import { useId, useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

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

/** Illustrative alignment of each entity to schema.org: retrieved candidates, then the decision. */
const alignment: Record<string, { candidates: string[]; reranked: string[]; decision: string; isNew: boolean }> = {
  who: { candidates: ['NGO', 'Organization', 'GovernmentOrganization'], reranked: ['Organization', 'NGO', 'GovernmentOrganization'], decision: 'Organization', isNew: false },
  drc: { candidates: ['Place', 'AdministrativeArea', 'Country'], reranked: ['Country', 'AdministrativeArea', 'Place'], decision: 'Country', isNew: false },
  kamba: { candidates: ['Person', 'Patient', 'Organization'], reranked: ['Person', 'Patient', 'Organization'], decision: 'Person', isNew: false },
  outbreak: { candidates: ['Event', 'MedicalCondition', 'InfectiousDisease'], reranked: ['Event', 'InfectiousDisease', 'MedicalCondition'], decision: 'DiseaseOutbreak', isNew: true },
  trial: { candidates: ['MedicalTrial', 'Event', 'CreativeWork'], reranked: ['Event', 'MedicalTrial', 'CreativeWork'], decision: 'ClinicalTrialLaunch', isNew: true },
};

/** Illustrative consolidation: similar new terms from several articles merge, then join the hierarchy. */
const merges = [
  { variants: ['TrialLaunch', 'ClinicalTrialStart', 'ClinicalTrialLaunch'], merged: 'ClinicalTrialLaunch' },
  { variants: ['Outbreak', 'EpidemicEvent', 'DiseaseOutbreak'], merged: 'DiseaseOutbreak' },
];

const alignOrder = ['who', 'drc', 'kamba', 'outbreak', 'trial'];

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
  const [edge, setEdge] = useState<string>(edges[0].id);
  const [entity, setEntity] = useState<string>('who');
  const baseId = useId();


  const name = stages[stage]?.label.toLowerCase() ?? '';
  const showTypes = name !== 'extract';
  const grounding = name === 'ground';
  const consolidating = name === 'consolidate';
  const aligning = name === 'align';
  const aligned = alignment[entity];
  const activeEdge = edges.find((e) => e.id === edge) ?? edges[0];
  const phrases = grounding
    ? [activeEdge.evidence]
    : aligning
      ? [nodes.find((n) => n.id === entity)?.mention ?? '']
      : consolidating
        ? nodes.filter((n) => alignment[n.id]?.isNew).map((n) => n.mention)
        : nodes.map((n) => n.mention);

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
                setEntity('who');
              }}
              onKeyDown={(event) => {
                const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
                if (!step) return;
                event.preventDefault();
                const next = (stage + step + stages.length) % stages.length;
                setStage(next);
                setEntity('who');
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
                const isNewTerm = alignment[n.id]?.isNew ?? false;
                const focus = aligning ? n.id === entity : consolidating ? isNewTerm : true;
                const accent = (aligning && n.id === entity) || (consolidating && isNewTerm);
                return (
                  <g
                    key={n.id}
                    opacity={focus ? 1 : 0.4}
                    style={{ transition: 'opacity 250ms ease', cursor: aligning ? 'pointer' : undefined }}
                    onClick={aligning ? () => setEntity(n.id) : undefined}
                  >
                    <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="12" fill={fill} fillOpacity={opacity} stroke={accent ? '#1A7069' : stroke} strokeWidth={accent ? 3 : 1} />
                    <text x={cx} y={showTypes ? n.y + n.h / 2 - 3 : n.y + n.h / 2 + 5} textAnchor="middle" fill="#30261f" fontSize="13" fontWeight="700">
                      {n.label}
                    </text>
                    {showTypes && (
                      <text x={cx} y={n.y + n.h / 2 + 15} textAnchor="middle" fill={accent ? '#155E58' : '#54463A'} fontSize="10" fontWeight={accent ? 700 : 400}>
                        {n.type}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {aligning && aligned && (
          <div className="mt-4">
            <p className="text-xs font-semibold text-ink-600">Choose an entity to see how it is matched to schema.org:</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {alignOrder.map((id) => nodes.find((n) => n.id === id)!).map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    aria-pressed={n.id === entity}
                    onClick={() => setEntity(n.id)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                      n.id === entity ? 'border-contrast-600 bg-contrast-300/40 text-ink-900' : 'border-paper-300 bg-paper-50 text-ink-700 hover:border-contrast-600'
                    }`}
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
            <ol className="mt-4 grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
              <li className="rounded-xl border border-paper-200 bg-paper-50 p-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-600">1 · Retrieve candidates</p>
                <p className="mt-1 text-xs text-ink-600">Embedding search over schema.org</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {aligned.candidates.map((c) => (
                    <span key={c} className="rounded-md border border-paper-300 bg-white px-2 py-0.5 font-mono text-[11px] text-ink-700">{c}</span>
                  ))}
                </div>
              </li>
              <ArrowRight aria-hidden="true" className="hidden h-4 w-4 self-center text-ink-400 md:block" />
              <li className="rounded-xl border border-paper-200 bg-paper-50 p-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-600">2 · Rerank</p>
                <p className="mt-1 text-xs text-ink-600">Cross-encoder puts the best fit first</p>
                <ol className="mt-2 space-y-1">
                  {aligned.reranked.map((c, i) => (
                    <li key={c} className="flex items-center gap-2 font-mono text-[11px] text-ink-700">
                      <span className="w-3 text-ink-400">{i + 1}</span>
                      <span className={i === 0 ? 'font-semibold text-ink-900' : ''}>{c}</span>
                    </li>
                  ))}
                </ol>
              </li>
              <ArrowRight aria-hidden="true" className="hidden h-4 w-4 self-center text-ink-400 md:block" />
              <li className={`rounded-xl border p-3 ${aligned.isNew ? 'border-accent-400/60 bg-accent-300/20' : 'border-[#5FA39B]/60 bg-[#5FA39B]/15'}`}>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-600">3 · LLM decides</p>
                <p className="mt-1 text-xs text-ink-600">{aligned.isNew ? 'No term fits, so a new one is created' : 'An existing schema.org term fits'}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-white px-2 py-1 font-mono text-xs font-semibold text-ink-900">
                  {aligned.isNew ? <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-accent-600" /> : <Check aria-hidden="true" className="h-3.5 w-3.5 text-contrast-600" />}
                  {aligned.decision}
                </p>
              </li>
            </ol>
          </div>
        )}

        {consolidating && (
          <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div className="rounded-xl border border-paper-200 bg-paper-50 p-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-600">Merge similar new terms</p>
              <p className="mt-1 text-xs text-ink-600">Terms created in different articles that mean the same thing become one</p>
              <ul className="mt-3 space-y-3">
                {merges.map((m) => (
                  <li key={m.merged} className="flex flex-wrap items-center gap-1.5">
                    {m.variants.map((v) => (
                      <span key={v} className="rounded-md border border-paper-300 bg-white px-2 py-0.5 font-mono text-[11px] text-ink-600">{v}</span>
                    ))}
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-ink-400" />
                    <span className="rounded-md bg-[#1A7069] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">{m.merged}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-paper-200 bg-paper-50 p-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-600">Place in the hierarchy</p>
              <p className="mt-1 text-xs text-ink-600">Each new term sits under the closest schema.org type</p>
              <div className="mt-3 font-mono text-[12px] text-ink-700">
                <p className="font-semibold text-ink-900">Event <span className="font-sans text-[10px] font-normal text-ink-500">schema.org</span></p>
                <p className="ml-3 border-l border-paper-300 pl-3 pt-1.5">ClinicalTrialLaunch <span className="font-sans text-[10px] text-accent-700">new</span></p>
                <p className="ml-3 border-l border-paper-300 pl-3 pt-1.5">DiseaseOutbreak <span className="font-sans text-[10px] text-accent-700">new</span></p>
              </div>
            </div>
          </div>
        )}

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
