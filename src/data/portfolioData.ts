export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  icon: 'code' | 'circuit' | 'phase';
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  diagramType: 'three-phase' | 'ohms-law';
  diagramLabel: string;
}

export interface FocusArea {
  title: string;
  icon: 'users' | 'message' | 'spark';
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certification', href: '#certification' },
  { label: 'Contact', href: '#contact' },
];

export const PROFILE_DATA = {
  name: 'Minakshi Mahesh Chavan',
  shortName: 'Minakshi Chavan',
  role: 'B.Tech Electrical Engineering Student · HR Team Member at AVRMitra',
  yearLabel: 'Third-Year B.Tech Electrical Engineering',
  hrBadgeLabel: 'HR Team Member · AVRMitra',
  location: 'Yeola, Nashik, Maharashtra',
  email: 'chavanminakshi8077@gmail.com',
  photoPath: '/images/minakshi-profile.png',
  photoAlt: 'Portrait of Minakshi Mahesh Chavan, B.Tech Electrical Engineering student',
  heroIntroduction:
    'Motivated Electrical Engineering student with an interest in electrical systems, MATLAB and practical engineering applications. Alongside her academic journey, she is also part of the AVRMitra team in an HR role.',
  resumePath: '/Minakshi_Mahesh_Chavan_Resume.pdf',
  resumeDownloadName: 'Minakshi_Mahesh_Chavan_Resume.pdf',
};

export const ABOUT_DATA = {
  paragraphs: [
    'Minakshi Mahesh Chavan is a Third-Year B.Tech Electrical Engineering student at Matoshri Institute of Technology, Dhanore, Yeola, Nashik, with an active interest in electrical circuits, electrical systems, and MATLAB.',
    'She has completed the MATLAB Onramp training course offered by MathWorks and also contributes as an HR team member at AVRMitra, bringing a people-focused perspective alongside her engineering education.',
  ],
  highlights: [
    { label: 'Academic Identity', value: 'Third-Year B.Tech Electrical Engineering' },
    { label: 'Institution', value: 'Matoshri Institute of Technology, Yeola' },
    { label: 'Professional Identity', value: 'HR Team Member — AVRMitra' },
    { label: 'Technical Certification', value: 'MATLAB Onramp (MathWorks)' },
  ],
};

export const EDUCATION_DATA = {
  degree: 'Bachelor of Technology in Electrical Engineering',
  institution: 'Matoshri Institute of Technology, Dhanore, Yeola, Nashik',
  cgpa: '6.63 / 10',
  currentYear: 'Third Year',
  expectedGraduation: '2028',
};

export const EXPERIENCE_DATA = {
  sectionTitle: 'People, Teams & Professional Journey',
  mainIdentity: 'Human Resources (HR) — AVRMitra',
  company: 'AVRMitra',
  designation: 'HR Team Member',
  hrProfileTitle: 'Head of Human Resources (HR)',
  hrProfileUrl: 'https://www.avrmitra.com/hr',
  hrProfileLabel: 'View Official HR Profile',
  website: 'https://avrmitra.com/',
  hrIntro:
    "Being part of AVRMitra's team, Minakshi is associated with the Human Resources function, bringing a people-focused perspective to a growing technology startup. Alongside her Electrical Engineering education, she represents the importance of communication, collaboration and people-centered teamwork within the company.",
  hrSupporting:
    'Her HR association reflects an interest in people, team coordination and creating a positive collaborative environment as AVRMitra develops digital products across education, academic publishing, developer learning and agriculture.',
  focusAreas: [
    { title: 'People & Team Collaboration', icon: 'users' },
    { title: 'Communication & Coordination', icon: 'message' },
    { title: 'Positive Team Environment', icon: 'spark' },
  ] as FocusArea[],
  companyFeatureTitle: 'Part of the AVRMitra Team',
  companyStory:
    'AVRMitra is a technology product company building digital platforms across education, academic publishing, developer training and agriculture.',
  products: ['AJETAS', 'AVRCampus', 'AVRGreen', 'DigiAgro', 'AVRShaper', 'EduLoanRAG'],
  academicJourney: [
    'Third-Year B.Tech Electrical Engineering',
    'Electrical Fundamentals',
    'MATLAB Onramp',
    'Academic Projects',
  ],
  professionalJourney: [
    'AVRMitra Team',
    'HR Association',
    'People & Team Collaboration',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-software',
    category: 'Programming / Software',
    icon: 'code',
    items: ['MATLAB Fundamentals'],
  },
  {
    id: 'electrical',
    category: 'Electrical',
    icon: 'circuit',
    items: ['Basic Electrical Circuits', "Ohm's Law", 'Basic Circuit Analysis'],
  },
  {
    id: 'core-concepts',
    category: 'Core Concepts',
    icon: 'phase',
    items: ['Fundamentals of Three-Phase Electrical Systems'],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'three-phase-indicator',
    title: 'Three-Phase Sequence Indicator Using Two Bulbs and a Capacitor',
    subtitle: 'Electrical Engineering Project',
    description:
      'Studied a circuit-based method for indicating the phase sequence in a three-phase electrical supply. Explored the role of two bulbs and a capacitor in the phase-sequence indicator circuit.',
    diagramType: 'three-phase',
    diagramLabel: 'Educational schematic: two bulbs and a capacitor across R, Y, B phases',
  },
  {
    id: 'ohms-law-circuit',
    title: "Ohm's Law Circuit",
    subtitle: 'Electrical Engineering Project',
    description:
      "Studied the relationship between voltage, current, and resistance in an electrical circuit. Applied Ohm's Law to understand basic circuit behaviour.",
    diagramType: 'ohms-law',
    diagramLabel: 'Educational schematic: voltage source, resistor, and current flow (V = I × R)',
  },
];

export interface CertificateItem {
  id: string;
  name: string;
  issuer: string;
  recipient: string;
  dateLabel: string;
  completionDate: string;
  detailLabel?: string;
  detailValue?: string;
  isPdf: boolean;
  filePath: string;
  previewImagePath: string;
  previewImageAlt: string;
  downloadName: string;
}

export const CERTIFICATIONS_DATA: CertificateItem[] = [
  {
    id: 'matlab-onramp',
    name: 'MATLAB Onramp',
    issuer: 'MathWorks Training Services',
    recipient: 'Minakshi Chavan',
    dateLabel: 'Completed',
    completionDate: '23 October 2026',
    detailLabel: 'Completion',
    detailValue: '100% · 2 Hours',
    isPdf: true,
    filePath: '/certificates/matlab-onramp-certificate.pdf',
    previewImagePath: '/certificates/matlab-onramp-preview.png',
    previewImageAlt:
      'Course Completion Certificate issued by MathWorks Training Services to Minakshi Chavan for 100% completion of MATLAB Onramp (2 hours) on 23 October 2026',
    downloadName: 'Minakshi_Chavan_MATLAB_Onramp_Certificate.pdf',
  },
  {
    id: 'basics-of-electric-vehicle',
    name: 'Basics of Electric Vehicle – English',
    issuer: 'ASDC / Eicher',
    recipient: 'Minakshi Mahesh Chavan',
    dateLabel: 'Issued',
    completionDate: '04/12/2026',
    isPdf: true,
    filePath: '/certificates/basics-of-electric-vehicle-certificate.pdf',
    previewImagePath: '/certificates/basics-of-electric-vehicle-preview.png',
    previewImageAlt:
      'Certificate of Completion issued by ASDC and Eicher to Minakshi Mahesh Chavan for Basics of Electric Vehicle - English on 04/12/2026',
    downloadName: 'Minakshi_Mahesh_Chavan_Basics_of_Electric_Vehicle_Certificate.pdf',
  },
  {
    id: 'yunova-electrical-wiring',
    name: 'Electrical Wiring Basics',
    issuer: 'YUNOVA',
    recipient: 'Minakshi Mahesh Chavan',
    dateLabel: 'Issued',
    completionDate: '4 December 2026',
    detailLabel: 'Level',
    detailValue: 'Intermediate',
    isPdf: false,
    filePath: '/certificates/yunova-electrical-wiring-certificate.webp',
    previewImagePath: '/certificates/yunova-electrical-wiring-certificate.webp',
    previewImageAlt:
      'YUNOVA Certificate of Learning for Minakshi Mahesh Chavan in Electrical Wiring Basics (Intermediate) issued 4 December 2026',
    downloadName: 'Minakshi_Mahesh_Chavan_YUNOVA_Electrical_Wiring_Certificate.webp',
  },
];
