import type { ExperienceItem, EducationItem } from '../types/portfolio';

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'freelance',
    role: 'Freelance Software Developer',
    organization: 'Independent',
    period: '2021 – Present',
    type: 'Freelance Engineering',
    location: 'Tunisia / Remote',
    summary:
      'Independently developed and delivered more than 15 software projects for individuals and businesses.',
    highlights: [
      'Independently developed and delivered more than 15 software projects for individuals and businesses.',
      'Built full-stack web applications, mobile applications, backend services, and administrative dashboards.',
      'Designed and integrated REST APIs, databases, authentication systems, and application workflows.',
      'Translated client requirements into technical solutions and managed development, debugging, and delivery.',
      'Adapted to different technologies and technical challenges through independent research and continuous learning.',
    ],
  },
  {
    id: 'sartex',
    role: 'Full-Stack Developer Intern',
    organization: 'SARtex',
    period: '2023',
    type: 'Internship · 4 months',
    location: 'Tunisia',
    summary:
      'Contributed to full-stack application development during a 4-month professional internship.',
    highlights: [
      'Contributed to full-stack application development during a professional internship.',
      'Worked on frontend and backend implementation.',
      'Participated in debugging, feature development, and technical problem-solving.',
    ],
  },
  {
    id: 'sitex',
    role: 'Full-Stack Developer Intern',
    organization: 'SITEX',
    period: 'June – September 2021',
    type: 'Internship · 4 months',
    location: 'Tunisia',
    summary:
      'Gained practical experience in software development within a professional environment during an internship from June to September 2021.',
    highlights: [
      'Gained practical experience in software development within a professional environment.',
      'Contributed to application development and technical implementation.',
      'Worked with development technologies and tools to support application requirements.',
    ],
  },
  {
    id: 'texpro',
    role: 'Intern',
    organization: 'TexPro',
    period: 'February – April 2020',
    type: 'Internship · 3 months',
    location: 'Tunisia',
    summary:
      'Completed a professional internship at TexPro from February to April 2020.',
    highlights: [
      'Completed a professional internship at TexPro (February – April 2020).',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'epi-cybersecurity',
    degree: 'Engineering Degree in Cybersecurity — Final Year',
    institution: 'EPI Digital School, Tunisia',
    status: 'Current (Seeking PFE — 15 Jan 2027)',
    focus: 'Network Security, Infrastructure Security, SOC/SIEM & Security Automation',
    details: [
      'Hands-on coursework and lab engineering across FortiGate firewalls, IPsec site-to-site VPNs, centralized Syslog, Wazuh SIEM, Active Directory, and controlled web security testing.',
      'Seeking a 6-month final-year engineering internship (PFE), starting 15 January 2027 (4 months possible).',
    ],
  },
  {
    id: 'kebili-software',
    degree: "Bachelor's Degree in Software Development",
    institution: 'Higher Institution of Kebili, Tunisia',
    status: 'Completed',
    focus: 'Full-Stack Development, Databases, Algorithms & Software Architecture',
    details: [
      'Built strong foundations in software engineering, object-oriented programming, SQL/NoSQL data modeling, web development, and mobile application architecture.',
      'Directly underpins current security engineering work by enabling custom Python automation and analyst-support tooling.',
    ],
  },
];
