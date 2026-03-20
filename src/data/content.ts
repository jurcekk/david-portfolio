export interface Experience {
  company: string;
  location: string;
  role: string;
  period: string;
  description: string[];
}

export interface Project {
  title: string;
  tech: string[];
  description: string[];
}

export interface Education {
  institution: string;
  location: string;
  field: string;
  period: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const personalInfo = {
  name: 'David Jurček',
  role: 'Frontend Developer',
  location: 'Subotica, Serbia',
  email: 'jurcekdavid@gmail.com',
  phone: '+381 61 722 3626',
  linkedin: 'https://www.linkedin.com/in/david-jurcek-708647244/',
  tagline: 'Building polished, performant user interfaces.',
  bio: [
    "I'm a frontend developer based in Subotica, Serbia, passionate about crafting modern web and mobile applications. I work with React and React Native to build intuitive, high-performance user interfaces.",
    'Currently at Infostud, I maintain enterprise CRM systems and build new platforms from the ground up. I care deeply about user experience, clean code, and keeping tech stacks up to date.',
  ],
};

export const experiences: Experience[] = [
  {
    company: 'Infostud',
    location: 'Subotica, Serbia',
    role: 'Frontend Developer',
    period: 'May 2024 — Present',
    description: [
      'Maintaining and enhancing an internal CRM system — delivering new features, improving reliability, and refining the user experience',
      'Managing package and library updates, keeping the technology stack current',
      'Contributing to a new job administration platform used by internal teams for managing job listings',
    ],
  },
  {
    company: 'Concordsoft Solutions',
    location: 'Subotica, Serbia',
    role: 'React Native Developer Intern',
    period: 'Feb 2023 — Sep 2023',
    description: [
      'Developed mobile applications using React Native (Expo), enhancing mobile user experiences',
      'Engaged directly with clients to gather feedback and align project goals',
      'Assisted in UI/UX design, ensuring seamless and intuitive interfaces',
    ],
  },
];

export const projects: Project[] = [
  {
    title: 'Job Administration',
    tech: ['React v18', 'Tailwind CSS', 'Zustand', 'Ant Design'],
    description: [
      'Enhanced performance with a virtualized table view handling up to 100 job listings',
      'Made the large job editing form fully responsive on smaller screens',
      'Focused on creating a highly intuitive UI while maintaining consistency with the legacy system',
    ],
  },
  {
    title: 'CRM',
    tech: ['React', 'Tailwind CSS', 'styled-components'],
    description: [
      'Implemented a new UX for job packages',
      'Migrated styling from deprecated styled-components to Tailwind CSS',
      'Developed a dashboard displaying salary data for specific roles',
      'Created a sales team dashboard with client segmentation and statistics',
    ],
  },
  {
    title: 'Sluš',
    tech: ['React Native', 'Expo'],
    description: [
      'Built an audiobook listening app for Serbian-language content',
      'Implemented subscription packages',
      'Significantly improved the audio player user experience',
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frameworks',
    items: ['React', 'React Native', 'Expo'],
  },
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Styling',
    items: ['Tailwind CSS', 'CSS Modules', 'styled-components'],
  },
  {
    category: 'State & UI',
    items: ['Zustand', 'Ant Design'],
  },
];

export const education: Education[] = [
  {
    institution: 'Subotica Tech',
    location: 'College of Applied Sciences, Subotica',
    field: 'Informatics',
    period: 'Oct 2020 — March 2024',
  },
  {
    institution: 'Technical School „Ivan Sarić"',
    location: 'Subotica, Serbia',
    field: 'Information Technology',
    period: 'Sep 2016 — May 2020',
  },
];

export const quickFacts = [
  { label: 'Location', value: 'Subotica, Serbia' },
  { label: 'Experience', value: '2+ years' },
  { label: 'Speedcubing', value: '~20s avg, 12s PB' },
  { label: 'Board Games', value: 'Catan & Omerta' },
];

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
