import { projects } from '../../data/content';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Projects() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="projects" ref={ref} className="reveal py-section">
      <div className="mx-auto max-w-[1100px] px-6">
        <h2 className="text-[1.75rem] font-bold">
          <span className="text-accent font-mono text-xl font-normal mr-2">03.</span>
          Projects
        </h2>
        <div className="w-[60px] h-[3px] bg-accent mt-4 mb-12" />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="relative bg-bg-card border border-border rounded-xl p-8 pt-[calc(2rem+3px)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_8px_30px_var(--color-accent-dim)]"
            >
              {/* Gradient top bar */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-accent to-accent-secondary" />

              <h3 className="text-xl font-semibold mb-4">{project.title}</h3>
              <ul className="flex flex-col gap-2 mb-6">
                {project.description.map((item, j) => (
                  <li key={j} className="pl-6 text-sm text-text-secondary leading-relaxed relative">
                    <span className="absolute left-0 text-accent">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="inline-block px-2.5 py-1 bg-accent-dim text-accent rounded-full text-xs font-mono font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
