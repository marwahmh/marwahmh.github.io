import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, FileText, Github, Globe } from 'lucide-react';
import { projects } from '@/data/projects';
import type { Project, ProjectLink, ProjectSection } from '@/data/projects';
import { BirdClassificationPreview, PlaceholderArt, TextToGraphPreview } from '@/components/Projects';
import { TechnologyStack } from '@/components/TechnologyStack';
import { profile } from '@/data/profile';

const allProjects: Project[] = [...projects].sort(
  (a, b) => (b.priority ?? 0) - (a.priority ?? 0),
);

const linkIcons: Record<ProjectLink['kind'], typeof Github> = {
  code: Github,
  document: FileText,
  demo: Globe,
};

function SectionTable({ heading, table }: { heading: string; table: NonNullable<ProjectSection['table']> }) {
  return (
    <div className="mt-4">
      <div className="overflow-x-auto rounded-xl border border-paper-200 bg-white">
        <table className="w-full border-collapse text-left text-sm" aria-label={heading}>
          <thead>
            <tr className="border-b border-paper-200 bg-paper-100/80 text-ink-700">
              {table.columns.map((column, index) => (
                <th key={column} scope="col" className={`px-3 py-2.5 font-semibold sm:px-4 ${index > 0 ? 'text-right' : ''}`}>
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
                {row.map((cell, index) => (
                  <td key={table.columns[index]} className={`px-3 py-2.5 sm:px-4 ${index > 0 ? 'text-right tabular-nums' : ''}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="mt-2 text-sm leading-relaxed text-ink-500">{table.note}</p>}
    </div>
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
  const isTextToGraph = 'visualization' in project && project.visualization === 'text-to-graph';
  const isBirdClassification = 'visualization' in project && project.visualization === 'bird-classification';

  return (
    <article className="pb-20 pt-36 sm:pt-32">
      <div className="container-site animate-fade-in">
        <Link
          to="/"
          state={{ restore: true }}
          className="inline-flex items-center gap-2 rounded-full text-sm font-medium text-ink-600 transition hover:text-accent-600"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to projects
        </Link>

        <div className="mt-8 flex items-start justify-between gap-5">
          <h1 className="max-w-3xl font-display text-4xl font-medium tracking-tight text-ink-900 sm:text-5xl">
            {project.title}
          </h1>
          {'mark' in project && project.mark && (
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-paper-200 bg-white p-2 shadow-sm">
              <img src={project.mark.src} alt={project.mark.alt} className="h-full w-full object-contain" />
            </span>
          )}
        </div>

        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-700">{project.summary}</p>
        <p className="mt-3 text-sm text-ink-500">{project.meta.join(' · ')}</p>

        <dl
          className={`mt-8 grid gap-x-8 gap-y-6 border-y border-paper-300 py-6 sm:grid-cols-2 ${
            project.highlights.length === 4 ? 'lg:grid-cols-4' : project.highlights.length === 3 ? 'lg:grid-cols-3' : ''
          }`}
        >
          {project.highlights.map((highlight) => (
            <div key={highlight.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm leading-snug text-ink-600">{highlight.label}</dt>
              <dd className="font-display text-3xl font-medium tracking-tight text-contrast-700">{highlight.value}</dd>
            </div>
          ))}
        </dl>

        {/* Hero visual */}
        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-3xl border border-paper-200 bg-white shadow-md">
          {isTextToGraph ? (
            <TextToGraphPreview />
          ) : isBirdClassification && project.image ? (
            <BirdClassificationPreview image={project.image} />
          ) : project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt ?? project.title}
              className={`h-full w-full ${
                project.imageFit === 'contain' ? 'object-contain p-4' : 'object-cover'
              }`}
            />
          ) : (
            <PlaceholderArt title={project.title} />
          )}
        </div>

        {project.imageCredits && (
          <div className="mt-3 flex flex-wrap justify-end gap-x-2 gap-y-1 text-xs text-ink-500">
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

        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_220px]">
          <div className="min-w-0 space-y-10">
            {project.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-xl font-semibold text-ink-900">{section.heading}</h2>
                {section.content && <p className="mt-2 leading-relaxed text-ink-600">{section.content}</p>}
                {section.bullets && (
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
              <figure className="overflow-hidden rounded-3xl border border-paper-200 bg-paper-100 shadow-sm">
                <img
                  src={project.detailImage.src}
                  alt={project.detailImage.alt}
                  className="block h-auto w-full"
                />
                <figcaption className="border-t border-paper-200 px-5 py-3 text-sm text-ink-600">
                  {project.detailImage.caption}
                </figcaption>
              </figure>
            )}
          </div>

          <aside className="space-y-6 md:border-l md:border-paper-200 md:pl-6">
            <div>
              <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-accent-700">Stack</h2>
              <div className="mt-3">
                <TechnologyStack items={project.stack} />
              </div>
            </div>

            {project.links && (
              <div>
                <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-accent-700">Links</h2>
                <div className="mt-3 flex flex-col items-start gap-2">
                  {project.links.map((link) => {
                    const Icon = linkIcons[link.kind];
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-start gap-2 text-sm font-medium text-accent-600 transition hover:text-accent-700"
                      >
                        <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" /> {link.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>

        <div className="mt-16 flex flex-col gap-3 rounded-3xl border border-paper-200 bg-paper-100/70 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-sans text-[11px] font-bold uppercase tracking-widest text-accent-700">Next project</p>
            <p className="mt-1 font-display font-semibold text-ink-900">{next.title}</p>
          </div>
          <Link to={`/projects/${next.slug}`} className="btn-primary shrink-0">
            View project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
