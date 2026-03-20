import { personalInfo, quickFacts } from '../../data/content';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function About() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="reveal py-section">
      <div className="mx-auto max-w-[1100px] px-6">
        <h2 className="text-[1.75rem] font-bold">
          <span className="text-accent font-mono text-xl font-normal mr-2">01.</span>
          About Me
        </h2>
        <div className="w-[60px] h-[3px] bg-accent mt-4 mb-12" />

        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr] md:items-start">
          <div className="flex flex-col gap-4">
            {personalInfo.bio.map((paragraph, i) => (
              <p key={i} className="text-text-secondary leading-7">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="bg-bg-card border border-border rounded-xl p-8">
            <h3 className="text-lg font-semibold text-text-primary mb-6">
              Quick Facts
            </h3>
            <ul className="flex flex-col gap-4">
              {quickFacts.map((fact, i) => (
                <li
                  key={fact.label}
                  className={`flex justify-between items-center ${
                    i < quickFacts.length - 1 ? 'pb-2 border-b border-border' : ''
                  }`}
                >
                  <span className="font-mono text-[0.8125rem] text-accent uppercase tracking-wider">
                    {fact.label}
                  </span>
                  <span className="text-[0.9375rem] text-text-secondary">
                    {fact.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
