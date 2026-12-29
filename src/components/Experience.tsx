import { GraduationCap } from 'lucide-react';
import { education, experience } from '@/data/profile';
import { CompanyMark, SimpleIconMark } from '@/components/TechnologyStack';
import { siEuropeanunion } from 'simple-icons';

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="container-site">
        <h2 className="font-display text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
          Education
        </h2>

        <div className="mt-8 grid gap-5">
          {education.map((item) => (
            <article key={item.degree} className="rounded-3xl border border-paper-200 bg-paper-100/65 p-5 sm:p-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage/30 text-ink-800">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-snug text-ink-900">{item.degree}</h3>
                    <div className="mt-2 space-y-1 text-sm leading-relaxed text-ink-600">
                      {item.institutions.map((institution) => <p key={institution}>{institution}</p>)}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.institutionMarks.map((mark) => (
                        <span
                          key={mark.name}
                          title={mark.name}
                          className="flex h-14 w-[4.5rem] items-center justify-center rounded-xl border border-paper-200 bg-white/80 p-2"
                        >
                          {mark.image ? (
                            <img src={mark.image} alt={mark.name} className="max-h-full max-w-full object-contain" />
                          ) : (
                            <span className="font-display text-xs font-semibold text-contrast-700">{mark.initials}</span>
                          )}
                        </span>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.scholarships.map((scholarship) => (
                        <span
                          key={scholarship.name}
                          className="inline-flex items-center gap-2 rounded-full border border-paper-200 bg-paper-50/80 px-3 py-1.5 text-xs font-medium text-ink-700"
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
                  </div>
                </div>
                <p className="shrink-0 rounded-full bg-accent-300/45 px-3 py-1 font-sans text-xs font-bold text-ink-800 sm:ml-12">
                  {item.period}
                </p>
              </div>
              <ul className="mt-4 list-disc space-y-2 pl-12 text-sm leading-relaxed text-ink-600 marker:text-accent-600">
                {item.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <h2 className="mt-16 font-display text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
          Work Experience
        </h2>
        <ol className="relative mt-8 space-y-9 border-l-2 border-sage/60 pl-7">
          {experience.map((item) => (
            <li key={item.role} className="relative">
              <CompanyMark name={item.brand} logo={item.logo} className="absolute -left-[2.25rem] shadow-sm" />
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-semibold text-ink-900">{item.role}</h3>
                  <p className="mt-1 text-sm text-ink-500">{item.org}</p>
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
      </div>
    </section>
  );
}
