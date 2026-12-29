import { additional, technicalSkills } from '@/data/profile';
import { TechnologyStack } from '@/components/TechnologyStack';

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="container-site">
        <h2 className="font-display text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
          Technical skills
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {technicalSkills.map((group) => (
            <article key={group.category} className="card p-5 sm:p-6">
              <h3 className="mb-4 font-display text-xl font-semibold text-ink-900">{group.category}</h3>
              <TechnologyStack items={group.items} />
            </article>
          ))}
        </div>

        <h2 className="mt-16 font-display text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
          Spoken languages
        </h2>
        <div className="card mt-8 p-5 sm:p-6">
          <div className="flex flex-wrap gap-2">
            {additional.languages.map((language) => <span key={language} className="tag">{language}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
