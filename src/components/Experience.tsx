import { GraduationCap } from 'lucide-react';
import { education, experience } from '@/data/profile';
import { CompanyMark, SimpleIconMark } from '@/components/TechnologyStack';
import { siEuropeanunion } from 'simple-icons';

export default function Experience() {
  return (
    <section id="experience" className="px-3 py-4 sm:px-4">
      <div className="panel-light mx-auto max-w-[88rem] py-14 sm:py-20">
      <div className="container-site">
        <h2 className="font-poster text-2xl font-medium uppercase leading-tight tracking-normal text-ink-900 sm:text-4xl">
          Work experience
        </h2>
        <ol className="relative mt-8 space-y-9 border-l-2 border-contrast-300 pl-7">
          {experience.map((item) => (
            <li key={item.role} className="relative">
              <CompanyMark name={item.brand} logo={item.logo} className="absolute -left-[2.25rem] shadow-sm" />
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-semibold text-ink-900">{item.role}</h3>
                  <p className="mt-1 text-sm text-ink-600">
                    {item.url ? (
                      <>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-ink-800 underline decoration-ink-900/25 underline-offset-4 transition hover:text-contrast-600 hover:decoration-contrast-600"
                        >
                          {item.org.split(' | ')[0]}
                        </a>
                        {item.org.includes(' | ') && ` | ${item.org.split(' | ').slice(1).join(' | ')}`}
                      </>
                    ) : (
                      item.org
                    )}
                  </p>
                </div>
                <p className="shrink-0 rounded-full bg-accent-300/45 px-3 py-1 font-sans text-xs font-bold text-ink-800">
                  {item.period}
                </p>
              </div>
              <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-600 marker:text-accent-600">
                {item.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <h2 id="education" className="mt-20 font-poster text-2xl font-medium uppercase leading-tight tracking-normal text-ink-900 sm:text-4xl">
          Education
        </h2>

        <div className="mt-8 border-t border-paper-300">
          {education.map((item) => (
            <article key={item.degree} className="grid gap-5 border-b border-paper-300 py-8 sm:grid-cols-[1fr_180px] sm:items-start">
              <div className="flex items-start gap-4">
                <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border-b-2 border-accent-400 text-ink-800">
                  <GraduationCap aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold leading-snug text-ink-900">{item.degree}</h3>
                    <div className="mt-2 space-y-1 text-sm leading-relaxed text-ink-600">
                      {item.institutions.map((institution) => <p key={institution}>{institution}</p>)}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-5">
                      {item.institutionMarks.map((mark) => (
                        <span
                          key={mark.name}
                          title={mark.name}
                          className="flex h-12 w-16 items-center justify-center"
                        >
                          {mark.image ? (
                            <img src={mark.image} alt={mark.name} loading="lazy" className="max-h-full max-w-full object-contain" />
                          ) : (
                            <span className="font-display text-xs font-semibold text-contrast-700">{mark.initials}</span>
                          )}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.scholarships.map((scholarship) => (
                        <span
                          key={scholarship.name}
                          className="inline-flex items-center gap-2 border-l-2 border-accent-400 pl-3 py-1 text-xs font-medium text-ink-700"
                        >
                          {scholarship.mark === 'EU' ? (
                            <SimpleIconMark icon={siEuropeanunion} className="h-4 w-4" />
                          ) : (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-contrast-600 font-sans text-[7px] font-bold text-paper-50">
                              AGF
                            </span>
                          )}
                          {scholarship.name} · {scholarship.year}
                        </span>
                      ))}
                    </div>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-600 marker:text-accent-600">
                    {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </div>
              </div>
              <p className="border-l-2 border-sage pl-3 font-sans text-xs font-bold uppercase tracking-wide text-ink-700 sm:text-right sm:border-l-0 sm:border-r-2 sm:pr-3">
                  {item.period}
              </p>
            </article>
          ))}
        </div>

      </div>
      </div>
    </section>
  );
}
