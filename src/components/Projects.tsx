import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects, type Project } from '@/data/projects';
import RailwayApproachesDiagram from '@/components/RailwayApproachesDiagram';
import RailwayPhotoCover from '@/components/RailwayPhotoCover';
import KnowledgeGraphCover from '@/components/KnowledgeGraphCover';
import Reveal from '@/components/Reveal';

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
      <div className="flex max-h-[84%] min-h-0 min-w-0 flex-col self-center overflow-hidden rounded-2xl border border-paper-200 bg-paper-100/95 p-2 shadow-md sm:p-4">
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

          <rect x="255" y="107" width="165" height="58" rx="12" fill="#F7EFEC" stroke="#376966" />
          <text x="337" y="132" textAnchor="middle" fill="#54463A" fontSize="13" fontWeight="700">DR Congo</text>
          <text x="337" y="151" textAnchor="middle" fill="#54463A" fontSize="10">Country</text>

          <rect x="10" y="188" width="138" height="56" rx="12" fill="#F7EFEC" stroke="#376966" />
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
      aria-label="Three visually similar species: white-throated sparrow, song sparrow and Savannah sparrow"
      className="h-full w-full overflow-hidden bg-white"
    >
      <div className="flex h-full flex-col gap-2.5 p-3 sm:gap-3 sm:p-4">
        <p className="shrink-0 text-right font-sans text-[10px] text-ink-600 sm:text-xs">20 species · DINOv2-4</p>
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
      return <KnowledgeGraphCover />;
    case 'bird-classification':
      return <BirdClassificationPreview image={project.image} eager={eager} />;
    case 'railway-approaches':
      return <RailwayApproachesDiagram />;
    case 'railway-photo':
      return <RailwayPhotoCover image={project.image} alt={project.imageAlt ?? project.title} eager={eager} />;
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

const pad = (n: number) => String(n).padStart(2, '0');

/** One project tile: image with the text underneath, no card box. Two per row on wider screens. */
function ProjectTile({ item, index }: { item: PortfolioProject; index: number }) {
  const titleId = `tile-${item.slug}-title`;
  return (
    <Link to={`/projects/${item.slug}`} aria-labelledby={titleId} className="group flex h-full flex-col border-t border-white/10 pt-6">
      <span aria-hidden="true" className="relative block aspect-[1.65] w-full overflow-hidden rounded-xl bg-white">
        <span className="block h-full w-full transition duration-700 ease-out group-hover:scale-[1.04]">
          <ProjectVisual project={item} eager={index < 2} decorative padding="p-3" />
        </span>
        {item.mark && (
          <span className="absolute left-3 top-3 flex h-12 w-16 items-center justify-center rounded-lg bg-white p-1.5 shadow-md">
            <img src={item.mark.src} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
          </span>
        )}
        <span className="absolute right-3 top-3 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-ink-900 text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:bg-accent-400 group-hover:text-ink-900 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </span>

      <span className="mt-6 flex items-baseline gap-4">
        <span className="font-poster text-sm font-semibold text-ink-400 transition-colors duration-300 group-hover:text-accent-400">{pad(index + 1)}</span>
        <span
          id={titleId}
          className="font-display text-xl font-semibold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-contrast-300 sm:text-2xl"
        >
          {item.title}
        </span>
      </span>
      <span className="mt-3 block flex-1 text-[15px] leading-relaxed text-paper-300">{item.summary}</span>
      <span className="mt-4 flex items-center justify-between gap-4">
        <span aria-hidden="true" className="text-xs text-ink-400">
          {item.stack.slice(0, 4).join(' · ')}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-white">
          View
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </span>
    </Link>
  );
}

const sortedProjects: PortfolioProject[] = [...projects].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));

export default function Projects() {
  return (
    <section id="projects" className="px-3 py-4 sm:px-4" aria-labelledby="projects-heading">
      <div className="panel-dark mx-auto max-w-[88rem] py-14 sm:py-20">
        <div aria-hidden className="glow -right-20 top-10 h-96 w-96 bg-contrast-500/30" />
        <div aria-hidden className="glow -left-24 top-1/2 h-80 w-80 bg-accent-400/10 [animation-delay:-5s]" />
        <div className="container-site relative">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="projects-heading" className="font-poster text-2xl font-medium uppercase leading-tight tracking-normal text-white sm:text-4xl">
                Selected projects
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-paper-300">
              Projects in AI, data science and data engineering. Each page starts with the key results, followed by the technical detail.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:gap-x-14">
            {sortedProjects.map((item, index) => (
              <Reveal as="li" key={item.slug} delay={(index % 2) * 120}>
                <ProjectTile item={item} index={index} />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
