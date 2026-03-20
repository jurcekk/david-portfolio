import { experiences } from '../../data/content';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Experience() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="experience" ref={ref} className="reveal py-section bg-bg-secondary">
      <div className="mx-auto max-w-[1100px] px-6">
        <h2 className="text-[1.75rem] font-bold">
          <span className="text-accent font-mono text-xl font-normal mr-2">02.</span>
          Experience
        </h2>
        <div className="w-[60px] h-[3px] bg-accent mt-4 mb-12" />

        <div className="relative pl-8 md:pl-12">
          {/* Timeline line */}
          <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-border" />

          {experiences.map((exp, i) => (
            <div key={i} className={`relative ${i < experiences.length - 1 ? 'mb-12' : ''}`}>
              {/* Timeline node */}
              <div className="absolute -left-8 md:-left-12 top-2 w-3 h-3 rounded-full bg-accent border-2 border-bg-secondary" style={{ transform: 'translateX(calc(-50% + 1px))' }} />

              <div className="bg-bg-card border border-border rounded-xl p-8 transition-all duration-300 hover:border-accent hover:-translate-y-0.5">
                <div className="flex flex-col gap-2 mb-6 md:flex-row md:justify-between md:items-start">
                  <div>
                    <h3 className="text-lg font-semibold">{exp.role}</h3>
                    <p className="text-[0.9375rem] text-text-secondary">
                      {exp.company} <span className="text-text-muted mx-0.5">·</span> {exp.location}
                    </p>
                  </div>
                  <span className="font-mono text-[0.8125rem] text-accent whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <ul className="flex flex-col gap-2">
                  {exp.description.map((item, j) => (
                    <li key={j} className="pl-6 text-[0.9375rem] text-text-secondary leading-relaxed relative">
                      <span className="absolute left-0 text-accent">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
