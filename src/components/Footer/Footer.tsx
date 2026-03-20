import { personalInfo } from '../../data/content';
import { MailIcon, LinkedInIcon } from '../Icons';

export default function Footer() {
  return (
    <footer className="py-12">
      <div className="mx-auto max-w-[1100px] px-6">
        <div className="h-px bg-border mb-12" />
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} {personalInfo.name}
          </p>
          <div className="flex gap-4">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent transition-colors duration-150 flex items-center"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-text-muted hover:text-accent transition-colors duration-150 flex items-center"
              aria-label="Email"
            >
              <MailIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
