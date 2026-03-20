import { education } from '../../data/content';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Education() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="education" ref={ref} className="reveal py-section">
      <div className="mx-auto max-w-[1100px] px-6">
        <h2 className="text-[1.75rem] font-bold">
          <span className="text-accent font-mono text-xl font-normal mr-2">05.</span>
          Education
        </h2>
        <div className="w-[60px] h-[3px] bg-accent mt-4 mb-12" />

        <div className="grid gap-8 md:grid-cols-2">
          {education.map((edu) => (
            <div
              key={edu.institution}
              className="bg-bg-card border border-border border-l-[3px] border-l-accent rounded-xl p-8 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <h3 className="text-lg font-semibold mb-1">{edu.institution}</h3>
              <p className="text-sm text-text-muted mb-2">{edu.location}</p>
              <p className="text-[0.9375rem] text-text-secondary mb-4">{edu.field}</p>
              <span className="font-mono text-[0.8125rem] text-accent">{edu.period}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
