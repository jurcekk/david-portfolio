import { skillGroups } from '../../data/content';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Skills() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="skills" ref={ref} className="reveal py-section bg-bg-secondary">
      <div className="mx-auto max-w-[1100px] px-6">
        <h2 className="text-[1.75rem] font-bold">
          <span className="text-accent font-mono text-xl font-normal mr-2">04.</span>
          Skills
        </h2>
        <div className="w-[60px] h-[3px] bg-accent mt-4 mb-12" />

        <div className="grid gap-12 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="font-mono text-[0.8125rem] font-medium uppercase tracking-widest text-text-muted mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-bg-card border border-border rounded-md font-mono text-sm text-text-secondary transition-all duration-150 hover:border-accent hover:text-accent hover:bg-accent-dim"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
