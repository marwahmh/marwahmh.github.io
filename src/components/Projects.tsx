import { ArrowRight, ArrowUpRight, Eye } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { focusAreas, projectAreas, projects, type Project, type ProjectArea } from '@/data/projects';
import RailwayApproachesDiagram from '@/components/RailwayApproachesDiagram';
import { TechnologyStack } from '@/components/TechnologyStack';

type PortfolioProject = Project;

export function PlaceholderArt({ title }: { title: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-white p-5 sm:p-8">
      <div aria-hidden className="absolute -right-10 -top-14 h-40 w-40 rounded-full bg-paper-50/80 blur-2xl" />
      <div aria-hidden className="absolute -bottom-20 -left-8 h-44 w-44 rounded-full bg-accent-400/20 blur-2xl" />
      <div className="relative w-full max-w-sm rounded-3xl border border-paper-200 bg-paper-100/80 p-4 shadow-lg shadow-ink-900/10 backdrop-blur-sm sm:p-5">
        <div className="mb-3 flex items-center justify-end">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2 w-2 rounded-full bg-accent-400" />
            <span className="h-2 w-2 rounded-full bg-sage" />
            <span className="h-2 w-2 rounded-full bg-paper-300" />
          </div>
        </div>
        <svg viewBox="0 0 320 115" className="w-full text-accent-600" fill="none" aria-hidden>
          <path d="M8 92h304M8 58h304M8 24h304" stroke="#54463A" strokeOpacity=".12" />
          <path d="M24 82c28-2 34-43 64-36s36 35 63 20 39-48 67-37 39 27 78-8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <path d="M24 82c28-2 34-43 64-36s36 35 63 20 39-48 67-37 39 27 78-8v71H24z" fill="currentColor" fillOpacity=".12" />
          <circle cx="88" cy="46" r="5" fill="#A2AE9D" stroke="#fffafa" strokeWidth="2" />
          <circle cx="151" cy="66" r="5" fill="#C75F71" stroke="#fffafa" strokeWidth="2" />
          <circle cx="218" cy="29" r="5" fill="#A2AE9D" stroke="#fffafa" strokeWidth="2" />
        </svg>
        <p className="mt-2 truncate font-display text-sm font-semibold text-ink-800">{title}</p>
      </div>
    </div>
  );
}

export function TextToGraphPreview() {
  return (
    <div
      role="img"
      aria-label="News article text flowing into an extracted knowledge graph"
      className="grid h-full min-h-0 grid-cols-[minmax(0,0.9fr)_auto_minmax(0,1.2fr)] grid-rows-[minmax(0,1fr)] items-center gap-2 overflow-hidden bg-white p-3 sm:gap-4 sm:p-5"
    >
      <div className="flex h-[84%] min-h-0 min-w-0 flex-col justify-start overflow-hidden rounded-2xl border border-paper-200 bg-paper-100/95 p-2 shadow-md sm:p-4">
        <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-accent-700 sm:text-[10px]">
          Article excerpt
        </span>
        <p className="article-excerpt mt-2 min-h-0 text-[9px] leading-[1.25] text-ink-800 sm:text-[11px] sm:leading-[1.35]">
          A trial of potential treatments for the species of virus behind the current deadly Ebola outbreak in the
          Democratic Republic of Congo has begun, the World Health Organization (WHO) has announced. Health Minister
          Dr Samuel Roger Kamba called the launch a significant step forward, offering renewed hope to patients, their
          families, and affected communities.
        </p>
      </div>
      <ArrowRight className="h-5 w-5 text-contrast-600 sm:h-7 sm:w-7" aria-hidden />
      <div className="relative flex h-[84%] min-h-0 min-w-0 items-center justify-center overflow-hidden rounded-2xl border border-paper-200 bg-paper-100/90 shadow-md">
        <svg viewBox="0 0 430 270" className="h-full w-full p-1" aria-hidden>
          <defs>
            <marker id="kg-arrowhead" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
              <path d="M0 0 8 4 0 8z" fill="#376966" />
            </marker>
          </defs>
          <path d="M148 111c39-4 62-42 95-50M148 135c40 5 70 12 107 15M79 188v-26M242 207c-39-11-63-28-95-61M332 77v29" fill="none" stroke="#376966" strokeWidth="2" markerEnd="url(#kg-arrowhead)" />
          <text x="197" y="82" textAnchor="middle" fill="#376966" fontSize="10">about</text>
          <text x="199" y="143" textAnchor="middle" fill="#376966" fontSize="10">located in</text>
          <text x="89" y="178" fill="#376966" fontSize="9">announced</text>
          <text x="190" y="193" textAnchor="middle" fill="#376966" fontSize="9">commented on</text>
          <text x="341" y="96" fill="#376966" fontSize="9">in</text>

          <rect x="10" y="96" width="138" height="66" rx="12" fill="#F0B8B8" fillOpacity=".34" stroke="#C75F71" />
          <text x="79" y="123" textAnchor="middle" fill="#54463A" fontSize="14" fontWeight="700">Trial launch</text>
          <text x="79" y="145" textAnchor="middle" fill="#54463A" fontSize="10">ClinicalTrialLaunch</text>

          <rect x="243" y="17" width="177" height="60" rx="12" fill="#A2AE9D" fillOpacity=".42" stroke="#6B7F69" />
          <text x="331" y="43" textAnchor="middle" fill="#54463A" fontSize="14" fontWeight="700">Ebola outbreak</text>
          <text x="331" y="62" textAnchor="middle" fill="#54463A" fontSize="10">DiseaseOutbreak</text>

          <rect x="255" y="107" width="165" height="58" rx="12" fill="#F5F1E9" stroke="#376966" />
          <text x="337" y="132" textAnchor="middle" fill="#54463A" fontSize="13" fontWeight="700">DR Congo</text>
          <text x="337" y="151" textAnchor="middle" fill="#54463A" fontSize="10">Country</text>

          <rect x="10" y="188" width="138" height="56" rx="12" fill="#F5F1E9" stroke="#376966" />
          <text x="79" y="212" textAnchor="middle" fill="#54463A" fontSize="13" fontWeight="700">WHO</text>
          <text x="79" y="231" textAnchor="middle" fill="#54463A" fontSize="10">Organization</text>

          <rect x="242" y="199" width="178" height="56" rx="12" fill="#F0B8B8" fillOpacity=".22" stroke="#C75F71" />
          <text x="331" y="223" textAnchor="middle" fill="#54463A" fontSize="12" fontWeight="700">Samuel R. Kamba</text>
          <text x="331" y="242" textAnchor="middle" fill="#54463A" fontSize="10">Person</text>
        </svg>
      </div>
    </div>
  );
}

export function BirdClassificationPreview({ image, eager = true }: { image: string; eager?: boolean }) {
  const birds = [
    { name: 'White-throated sparrow', image },
    { name: 'Song sparrow', image: 'images/projects/song-sparrow.jpg' },
    { name: 'Savannah sparrow', image: 'images/projects/savannah-sparrow.jpg' },
  ];

  return (
    <div
      role="img"
      aria-label="Three visually similar sparrow species identified by a vision model"
      className="h-full w-full overflow-hidden bg-white"
    >
      <div className="flex h-full flex-col gap-2.5 p-3 sm:gap-3 sm:p-4">
        <div className="flex shrink-0 items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-ink-700">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-contrast-600/10 text-contrast-700">
              <Eye aria-hidden="true" className="h-4 w-4" />
            </span>
            <span className="font-sans text-xs font-semibold sm:text-sm">Vision model</span>
          </div>
          <span className="font-sans text-[10px] text-ink-600 sm:text-xs">20 species · DINOv2-4</span>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-3 gap-2 sm:gap-3">
          {birds.map((bird) => (
            <div key={bird.name} className="relative min-w-0 overflow-hidden rounded-xl bg-sage/20 shadow-sm">
              <img src={bird.image} alt="" aria-hidden loading={eager ? 'eager' : 'lazy'} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-900/65 via-transparent to-ink-900/10" />
              <div
                aria-hidden
                className="absolute inset-x-[9%] inset-y-[8%] rounded-lg border border-dashed border-paper-50/90"
              />
              <p className="absolute inset-x-1.5 bottom-1.5 text-center font-display text-[11px] font-semibold leading-tight text-paper-50 sm:inset-x-2 sm:bottom-2 sm:text-sm">
                {bird.name}
              </p>
            </div>
          ))}
        </div>
        <div className="flex shrink-0 items-center justify-between gap-2 text-[10px] text-ink-600 sm:text-xs">
          <span>Fine-grained species recognition</span>
          <span className="font-semibold text-contrast-700">90.5% test accuracy</span>
        </div>
      </div>
    </div>
  );
}

/** The main figure of a project: a built-in visualisation, the project image, or a placeholder. */
export function ProjectVisual({
  project,
  eager,
  decorative,
  padding,
}: {
  project: Project;
  eager: boolean;
  /** True inside a card link, where the title already names the link. */
  decorative: boolean;
  padding: string;
}) {
  switch (project.visualization) {
    case 'text-to-graph':
      return <TextToGraphPreview />;
    case 'bird-classification':
      return <BirdClassificationPreview image={project.image} eager={eager} />;
    case 'railway-approaches':
      return <RailwayApproachesDiagram />;
  }
  if (!project.image) return <PlaceholderArt title={project.title} />;
  return (
    <img
      src={project.image}
      alt={decorative ? '' : project.imageAlt ?? project.title}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`h-full w-full transition duration-300 ${
        project.imageFit === 'contain' ? `object-contain ${padding}` : 'object-cover group-hover:scale-[1.03]'
      }`}
    />
  );
}

function ProjectCard({ item, eager }: { item: PortfolioProject; eager: boolean }) {
  const mark = item.mark;
  const titleId = `card-${item.slug}-title`;
  const summaryId = `card-${item.slug}-summary`;
  const className =
    'card group flex flex-col overflow-hidden rounded-sm border-ink-900/30 transition duration-300 hover:-translate-y-1 hover:border-contrast-500 hover:shadow-[5px_5px_0_rgba(162,174,157,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-contrast-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-50';

  return (
    <Link
      to={`/projects/${item.slug}`}
      className={className}
      aria-labelledby={titleId}
      aria-describedby={summaryId}
    >
      <div className="relative aspect-[1.65] w-full overflow-hidden bg-white" aria-hidden="true">
        <ProjectVisual project={item} eager={eager} decorative padding="p-3" />
      </div>
      <div className="flex flex-1 flex-col bg-[linear-gradient(135deg,rgba(245,241,233,0.96),rgba(240,184,184,0.10)_58%,rgba(162,174,157,0.16))] p-5">
        <p className="mb-1.5 text-xs font-semibold text-accent-700">{item.focus}</p>
        <div className="flex items-start justify-between gap-3">
          <h3 id={titleId} className="font-display text-xl font-semibold leading-snug text-ink-900">
            {item.title}
          </h3>
          {mark && (
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-paper-200 bg-white p-2 shadow-sm">
              <img src={mark.src} alt={mark.alt} loading="lazy" className="h-full w-full object-contain" />
            </span>
          )}
        </div>
        <p id={summaryId} className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">
          {item.summary}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2" aria-hidden="true">
          <TechnologyStack items={item.stack.slice(0, 5)} />
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent-600">
            View project
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

const sortedProjects: PortfolioProject[] = [...projects].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));

function isArea(value: string | null): value is ProjectArea {
  return projectAreas.some((area) => area.id === value);
}

function FilterButton({
  label,
  count,
  pressed,
  onClick,
}: {
  label: string;
  count: number;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-contrast-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-50 ${
        pressed
          ? 'border-contrast-600 bg-contrast-600 text-paper-50'
          : 'border-paper-300 bg-paper-100/75 text-ink-700 hover:border-contrast-600 hover:text-contrast-700'
      }`}
    >
      {label}
      <span
        aria-hidden="true"
        className={`rounded-full px-1.5 text-xs tabular-nums ${pressed ? 'bg-paper-50/20' : 'bg-paper-200 text-ink-600'}`}
      >
        {count}
      </span>
    </button>
  );
}

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const param = searchParams.get('area');
  const area = isArea(param) ? param : null;
  const visible = area ? sortedProjects.filter((p) => focusAreas[p.focus] === area) : sortedProjects;
  const activeLabel = projectAreas.find((a) => a.id === area)?.label;

  const choose = (next: ProjectArea | null) => {
    const params = new URLSearchParams(searchParams);
    if (next) params.set('area', next);
    else params.delete('area');
    setSearchParams(params, { replace: true, preventScrollReset: true });
  };

  return (
    <section id="projects" className="py-12 sm:py-16" aria-labelledby="projects-heading">
      <div className="container-site">
        <h2 id="projects-heading" className="max-w-2xl font-display text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
          Projects
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-600">
          Projects in AI, data science and data engineering. Each page starts with the key results, followed by the technical detail.
        </p>

        <div role="group" aria-label="Filter projects by area" className="mt-6 flex flex-wrap gap-2">
          <FilterButton label="All" count={sortedProjects.length} pressed={!area} onClick={() => choose(null)} />
          {projectAreas.map((option) => (
            <FilterButton
              key={option.id}
              label={option.label}
              count={sortedProjects.filter((p) => focusAreas[p.focus] === option.id).length}
              pressed={area === option.id}
              onClick={() => choose(option.id)}
            />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {activeLabel ? `Showing ${visible.length} ${activeLabel} projects` : `Showing all ${visible.length} projects`}
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {visible.map((item, index) => (
            <ProjectCard key={item.slug} item={item} eager={index < 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
