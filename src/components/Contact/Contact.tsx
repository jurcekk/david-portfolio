import { personalInfo } from '../../data/content';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { MailIcon, PhoneIcon, MapPinIcon } from '../Icons';

export default function Contact() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="contact" ref={ref} className="reveal py-section bg-bg-secondary">
      <div className="mx-auto max-w-[1100px] px-6 text-center">
        <h2 className="text-[1.75rem] font-bold">
          <span className="text-accent font-mono text-xl font-normal mr-2">06.</span>
          Get In Touch
        </h2>
        <div className="w-[60px] h-[3px] bg-accent mt-4 mb-12 mx-auto" />

        <p className="text-lg text-text-secondary mb-12 max-w-[480px] mx-auto">
          Interested in working together? Feel free to reach out.
        </p>

        <div className="flex flex-col items-center gap-6">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-4 text-base text-text-secondary hover:text-accent transition-colors duration-150"
          >
            <MailIcon className="text-accent shrink-0" />
            <span>{personalInfo.email}</span>
          </a>
          <a
            href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-4 text-base text-text-secondary hover:text-accent transition-colors duration-150"
          >
            <PhoneIcon className="text-accent shrink-0" />
            <span>{personalInfo.phone}</span>
          </a>
          <div className="flex items-center gap-4 text-base text-text-secondary">
            <MapPinIcon className="text-accent shrink-0" />
            <span>{personalInfo.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
