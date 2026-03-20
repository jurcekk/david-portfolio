import { useEffect, useRef } from 'react';
import { personalInfo } from '../../data/content';
import { ChevronDownIcon } from '../Icons';

export default function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (el) {
      requestAnimationFrame(() => el.classList.add('visible'));
    }
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-8">
      {/* Dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(0, 212, 255, 0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div ref={contentRef} className="reveal relative text-center max-w-[700px]">
        <p className="font-mono text-base text-accent mb-2 tracking-wider">
          Hi, I'm
        </p>
        <h1 className="text-[clamp(2.5rem,8vw,4.5rem)] font-bold leading-tight mb-4 bg-gradient-to-br from-accent to-accent-secondary bg-clip-text text-transparent">
          {personalInfo.name}
        </h1>
        <div className="flex items-center justify-center gap-1 mb-6">
          <span className="text-[clamp(1.125rem,3vw,1.5rem)] font-medium text-text-secondary">
            {personalInfo.role}
          </span>
          <span className="font-light text-accent animate-blink">|</span>
        </div>
        <p className="text-lg text-text-muted mb-12 max-w-[480px] mx-auto">
          {personalInfo.tagline}
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#projects"
            className="px-7 py-3 rounded-xl text-[0.9375rem] font-semibold bg-accent text-bg-primary hover:-translate-y-0.5 hover:shadow-[0_4px_24px_var(--color-accent-glow)] transition-all duration-150 cursor-pointer"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-7 py-3 rounded-xl text-[0.9375rem] font-semibold bg-transparent text-accent border border-accent hover:-translate-y-0.5 hover:bg-accent-dim transition-all duration-150 cursor-pointer"
          >
            Get In Touch
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 text-text-muted animate-float hover:text-accent transition-colors duration-150"
        aria-label="Scroll down"
      >
        <ChevronDownIcon size={28} />
      </a>
    </section>
  );
}
