import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChartBar, Expand, FileText, Github, Globe, Table2 } from 'lucide-react';
import { projects } from '@/data/projects';
import type { Project, ProjectLink, ProjectSection } from '@/data/projects';
import { ProjectVisual } from '@/components/Projects';
import { TechnologyStack } from '@/components/TechnologyStack';
import { profile } from '@/data/profile';
import ResultsChart from '@/components/ResultsChart';
import { chartableColumns } from '@/lib/chartData';
import KnowledgeGraphWalkthrough from '@/components/demos/KnowledgeGraphWalkthrough';
import RailwayLanesDemo from '@/components/demos/RailwayLanesDemo';

const allProjects: Project[] = [...projects].sort(
  (a, b) => (b.priority ?? 0) - (a.priority ?? 0),
);

const linkIcons: Record<ProjectLink['kind'], typeof Github> = {
  code: Github,
  document: FileText,
  demo: Globe,
};

function DataTable({ heading, table, hidden }: { heading: string; table: NonNullable<ProjectSection['table']>; hidden?: boolean }) {
  return (
    <div className={hidden ? 'sr-only' : undefined}>
      {/* Tables are sized to fit a 390 px screen; scrolling is only a fallback for very narrow ones. */}
      <div
        className="overflow-x-auto rounded-xl border border-paper-200 bg-white"
        tabIndex={0}
        role="region"
        aria-label={`${heading} table`}
      >
        <table className="w-full border-collapse text-left text-[13px] sm:text-sm">
          <caption className="sr-only">{heading}</caption>
          <thead>
            <tr className="border-b border-paper-200 bg-paper-100/80 align-bottom text-ink-700">
              {table.columns.map((column, index) => (
                <th
                  key={column}
                  scope="col"
                  className={`px-2.5 py-2 font-semibold leading-snug sm:px-4 sm:py-2.5 ${index > 0 ? 'text-right' : 'text-left'}`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr
                key={row[0]}
                className={`border-b border-paper-200 last:border-b-0 ${
                  rowIndex === table.highlightRow ? 'bg-sage/20 font-semibold text-ink-900' : 'text-ink-600'
                }`}
              >
                {row.map((cell, index) =>
                  index === 0 ? (
                    <th
                      key={table.columns[index]}
                      scope="row"
                      style={{ fontWeight: 'inherit' }}
                      className="px-2.5 py-2 text-left leading-snug sm:px-4 sm:py-2.5"
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={table.columns[index]}
                      className="whitespace-nowrap px-2.5 py-2 text-right tabular-nums sm:px-4 sm:py-2.5"
                    >
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SectionTable({ heading, table }: { heading: string; table: NonNullable<ProjectSection['table']> }) {
  const canChart = chartableColumns(table).length > 0;
  const [view, setView] = useState<'chart' | 'table'>(canChart ? 'chart' : 'table');

  return (
    <div className="mt-4">
      {canChart && (
        <div role="group" aria-label={`${heading}: view`} className="mb-2 flex justify-end gap-1">
          {(['chart', 'table'] as const).map((option) => {
            const Icon = option === 'chart' ? ChartBar : Table2;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={view === option}
                onClick={() => setView(option)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  view === option ? 'bg-ink-900 text-paper-50' : 'text-ink-600 hover:text-ink-900'
                }`}
              >
                <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                {option === 'chart' ? 'Chart' : 'Table'}
              </button>
            );
          })}
        </div>
      )}
      {view === 'chart' && <ResultsChart table={table} heading={heading} />}
      <DataTable heading={heading} table={table} hidden={view === 'chart'} />
      {table.note && <p className="mt-2 text-sm leading-relaxed text-ink-600">{table.note}</p>}
    </div>
  );
}

function SectionDemo({ section }: { section: ProjectSection }) {
  const bullets = section.bullets ?? [];
  if (section.demo === 'kg-pipeline') return <KnowledgeGraphWalkthrough bullets={bullets} />;
  if (section.demo === 'railway-lanes') return <RailwayLanesDemo bullets={bullets} />;
  return null;
}

function FullSizeLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 rounded text-xs font-semibold text-accent-600 underline-offset-2 hover:text-accent-700 hover:underline"
    >
      <Expand aria-hidden="true" className="h-3.5 w-3.5" />
      Open full size<span className="sr-only"> image (opens in a new tab)</span>
    </a>
  );
}

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = allProjects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  useEffect(() => {
    if (!project) return;
    const previous = document.title;
    document.title = `${project.title} | ${profile.name}`;
    return () => {
      document.title = previous;
    };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;

  const projectIndex = allProjects.findIndex((item) => item.slug === project.slug);
  const next = allProjects[(projectIndex + 1) % allProjects.length];
  const showsImageFile = !project.visualization && Boolean(project.image);

  return (
    <article className="pb-20 pt-24 sm:pt-32">
      <div className="container-site animate-fade-in">
        <Link
          to="/"
          state={{ restore: true }}
          className="inline-flex items-center gap-2 rounded-full text-sm font-medium text-ink-600 transition hover:text-accent-600"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to projects
        </Link>

        <div className="mt-6 flex items-start justify-between gap-5 sm:mt-8">
          <h1 className="max-w-3xl font-display text-[2rem] font-medium leading-tight tracking-tight text-ink-900 sm:text-5xl">
            {project.title}
          </h1>
          {project.mark && (
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-paper-200 bg-white p-2 shadow-sm sm:h-16 sm:w-16">
              <img src={project.mark.src} alt={project.mark.alt} className="h-full w-full object-contain" />
            </span>
          )}
        </div>

        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-700 sm:mt-5">{project.summary}</p>
        {project.meta.length > 0 && <p className="mt-3 text-sm text-ink-600">{project.meta.join(' · ')}</p>}

        {project.links && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Project links">
            {project.links.map((link) => {
              const Icon = linkIcons[link.kind];
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[2.5rem] items-center gap-2 rounded-full border border-paper-300 bg-paper-100/75 px-4 py-2 text-sm font-semibold text-ink-700 transition hover:border-contrast-600 hover:text-contrast-700"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        )}

        {project.highlights.length > 0 && (
        <dl
          className={`mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-paper-300 py-5 sm:gap-x-8 sm:py-6 ${
            project.highlights.length === 4 ? 'lg:grid-cols-4' : project.highlights.length === 3 ? 'lg:grid-cols-3' : ''
          }`}
        >
          {project.highlights.map((highlight) => (
            <div key={highlight.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm leading-snug text-ink-600">{highlight.label}</dt>
              <dd className="font-display text-2xl font-medium tracking-tight text-contrast-700 sm:text-3xl">
                {highlight.value}
              </dd>
            </div>
          ))}
        </dl>
        )}

        {/* Main figure */}
        <div className="relative mt-7 aspect-video w-full overflow-hidden rounded-2xl border border-paper-200 bg-white shadow-md sm:mt-8 sm:rounded-3xl">
          <ProjectVisual project={project} eager decorative={false} padding="p-2 sm:p-4" />
        </div>

        {(showsImageFile || project.imageCredits) && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-ink-600">
            {showsImageFile ? <FullSizeLink href={project.image} /> : <span />}
            {project.imageCredits && (
              <div className="flex flex-wrap justify-end gap-x-2 gap-y-1">
                {project.imageCredits.map((credit) => (
                  <span key={credit.href}>
                    <a href={credit.href} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                      {credit.label}
                    </a>
                    {credit.license && credit.licenseHref && (
                      <>
                        {' · '}
                        <a href={credit.licenseHref} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                          {credit.license}
                        </a>
                      </>
                    )}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="mt-8 grid gap-10 sm:mt-10 md:grid-cols-[minmax(0,1fr)_220px]">
          <div className="min-w-0 max-w-3xl space-y-9">
            {project.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-xl font-semibold text-ink-900">{section.heading}</h2>
                {section.content && <p className="mt-2 leading-relaxed text-ink-600">{section.content}</p>}
                {section.demo && <SectionDemo section={section} />}
                {section.bullets && !section.demo && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink-600 marker:text-accent-500">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.table && <SectionTable heading={section.heading} table={section.table} />}
              </section>
            ))}
            {project.detailImage && (
              <figure className="overflow-hidden rounded-2xl border border-paper-200 bg-paper-100 shadow-sm sm:rounded-3xl">
                <img
                  src={project.detailImage.src}
                  alt={project.detailImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full bg-white"
                />
                <figcaption className="flex flex-col gap-2 border-t border-paper-200 px-5 py-3 text-sm text-ink-600 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <span>{project.detailImage.caption}</span>
                  <span className="shrink-0">
                    <FullSizeLink href={project.detailImage.src} />
                  </span>
                </figcaption>
              </figure>
            )}
          </div>

          <aside className="md:border-l md:border-paper-200 md:pl-6">
            <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-accent-700">Stack</h2>
            <div className="mt-3">
              <TechnologyStack items={project.stack} />
            </div>
          </aside>
        </div>

        <div className="mt-24 flex flex-col gap-5 border-b border-t-2 border-b-ink-900/15 border-t-ink-900 py-8 sm:mt-32 sm:flex-row sm:items-center sm:justify-between sm:py-10">
          <div>
            <p className="inline-flex items-center gap-1.5 font-poster text-base font-semibold tracking-[-0.01em] text-accent-600">
              Up next
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </p>
            <p className="mt-1.5 max-w-2xl font-poster text-xl font-medium leading-snug tracking-[-0.02em] text-ink-600 sm:text-2xl">{next.title}</p>
          </div>
          <Link to={`/projects/${next.slug}`} className="btn-primary shrink-0">
            View project
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
