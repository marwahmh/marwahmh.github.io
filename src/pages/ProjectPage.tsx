import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, FileText, Github, Globe } from 'lucide-react';
import { projects } from '@/data/projects';
import { archive, type ArchiveEntry } from '@/data/archive';
import type { Project } from '@/data/projects';
import { BirdClassificationPreview, PlaceholderArt, TextToGraphPreview } from '@/components/Projects';
import { TechnologyStack } from '@/components/TechnologyStack';

const allProjects: (Project | ArchiveEntry)[] = [...projects, ...archive].sort(
  (a, b) => (b.priority ?? 0) - (a.priority ?? 0),
);

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = allProjects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) return <Navigate to="/" replace />;

  const projectIndex = allProjects.findIndex((item) => item.slug === project.slug);
  const next = allProjects[(projectIndex + 1) % allProjects.length];
  const isTextToGraph = 'visualization' in project && project.visualization === 'text-to-graph';
  const isBirdClassification = 'visualization' in project && project.visualization === 'bird-classification';

  return (
    <article className="pb-20 pt-28 sm:pt-32">
      <div className="container-site animate-fade-in">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-500 transition hover:text-accent-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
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

        {/* Hero visual */}
        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-3xl border border-paper-200 bg-gradient-to-br from-paper-200/65 via-paper-100 to-sage/30 shadow-md">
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

        {project.detailImage && (
          <figure className="mt-5 overflow-hidden rounded-3xl border border-paper-200 bg-paper-100 shadow-sm">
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

        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_220px]">
          <div className="space-y-8">
            {'sections' in project && project.sections ? (
              project.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-accent-700">
                    {section.heading}
                  </h2>
                  <p className="mt-3 leading-relaxed text-ink-600">{section.content}</p>
                </section>
              ))
            ) : (
              <>
                {project.problem && (
                  <section>
                    <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-accent-700">
                      Problem &amp; Approach
                    </h2>
                    <p className="mt-3 leading-relaxed text-ink-600">{project.problem}</p>
                  </section>
                )}
                {project.result && (
                  <section>
                    <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-accent-700">
                      Key Result
                    </h2>
                    <p className="mt-3 leading-relaxed text-ink-600">{project.result}</p>
                  </section>
                )}
              </>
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
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent-600 transition hover:text-accent-700"
                    >
                      <Github className="h-4 w-4" /> GitHub Repo
                    </a>
                  )}
                  {project.links.paper && (
                    <a
                      href={project.links.paper}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent-600 transition hover:text-accent-700"
                    >
                      <FileText className="h-4 w-4" /> Paper
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent-600 transition hover:text-accent-700"
                    >
                      <Globe className="h-4 w-4" /> Live Demo
                    </a>
                  )}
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
