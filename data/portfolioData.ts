export interface RoleGroup {
  roleTitle: string;
  responsibilities: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  position?: string;
  period?: string;
  roles?: RoleGroup[];
  responsibilities?: string[];
}

export interface CompetencyCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface TechGroup {
  id: string;
  category: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  title: string;
  detail: string;
  timeframe: string;
  note?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  url: string;
  iconKey: 'qa' | 'community' | 'tickets' | 'service' | 'admin';
}

export interface ContactMethod {
  id: 'email' | 'github' | 'discord' | 'facebook' | 'telegram';
  label: string;
  displayValue: string;
  href: string;
  external: boolean;
}

export const PROFILE = {
  name: 'Althea Tiara Cleofas',
  preferredName: 'Ara',
  brand: 'thegoated.ara',
  projectIdentity: 'thegoated.ara-portfolio',
  specialties: [
    'Game Testing & Quality Assurance',
    'Community Management & Support',
    'Customer Service & Ticket Support',
    'Administrative Support',
  ],
  introduction:
    'Helping improve player experiences, support online communities, and keep operations organized through reliable testing and support.',
  resumePath: `${import.meta.env.BASE_URL}assets/resume.pdf`,
  resumeFileName: 'Althea_Tiara_Cleofas_Resume.pdf',
};

export const ABOUT_PARAGRAPHS: string[] = [
  'I have experience in Roblox game testing, Discord ticket support, community assistance, and administrative work.',
  'My experience includes testing gameplay and game features, identifying and reporting bugs, responding to player concerns, handling Discord support tickets, assisting community members, and coordinating with other staff.',
  'I also have administrative experience in a computer shop, where I assisted customers, monitored computer usage, recorded daily sales, checked inventory, and reported operational issues.',
  'I am adaptable, detail-oriented, willing to learn, and interested in opportunities involving game testing, quality assurance, community support, customer service, and administrative assistance.',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'wildbyte-studios',
    company: 'WildByte Studios',
    position: 'Lead Game Tester',
    responsibilities: [
      'Assign and coordinate testing tasks among testers.',
      'Review and assess submitted bug reports.',
      'Coordinate with team members.',
      'Personally test gameplay and game features.',
      'Help maintain organized testing tasks and reports.',
    ],
  },
  {
    id: 'lokalidad-merkado',
    company: 'Lokalidad Studio — Merkado',
    roles: [
      {
        roleTitle: 'Game Tester',
        responsibilities: [
          'Test gameplay, features, and game updates.',
          'Identify and report bugs and technical issues.',
          'Provide feedback about gameplay and player experience.',
        ],
      },
      {
        roleTitle: 'Discord Ticket Support Representative',
        responsibilities: [
          'Respond to player questions, concerns, and support requests.',
          'Assist players with game-related issues.',
          'Handle Discord support tickets.',
          'Escalate complex concerns to moderators, owners, or developers.',
        ],
      },
      {
        roleTitle: 'Community Support Staff',
        responsibilities: [
          'Assist Discord community members.',
          'Communicate with players.',
          'Coordinate with other staff members.',
          'Direct concerns to the appropriate team members.',
        ],
      },
    ],
  },
  {
    id: 'gamerznet',
    company: 'GamerzNet Computer Shop',
    position: 'Administrative Staff',
    period: 'December 2023 – December 2024',
    responsibilities: [
      'Assist customers with their concerns.',
      'Monitor computer usage and rental time.',
      'Record and monitor daily sales.',
      'Check and monitor inventory.',
      'Report operational issues.',
      'Handle minor shop concerns.',
      'Refer more complex technical problems to the appropriate person.',
    ],
  },
];

export const CORE_COMPETENCIES: CompetencyCategory[] = [
  {
    id: 'qa',
    title: 'Game Testing & Quality Assurance',
    skills: [
      'Gameplay Testing',
      'Feature Testing',
      'Update Testing',
      'Bug Identification',
      'Bug Reporting',
      'Gameplay Feedback',
      'Basic QA Fundamentals',
    ],
  },
  {
    id: 'community',
    title: 'Community Management & Support',
    skills: [
      'Discord Community Support',
      'Player Communication',
      'Community Assistance',
      'Basic Moderation',
      'Staff Coordination',
    ],
  },
  {
    id: 'service',
    title: 'Customer Service & Ticket Support',
    skills: [
      'Discord Ticket Handling',
      'Customer Assistance',
      'Issue Resolution Support',
      'Concern Escalation',
      'Written Communication',
    ],
  },
  {
    id: 'admin',
    title: 'Administrative Support',
    skills: [
      'Data Entry',
      'Documentation',
      'File Management',
      'Inventory Monitoring',
      'Sales Recording',
      'Administrative Assistance',
      'Attention to Detail',
    ],
  },
];

export const TECHNICAL_PROFICIENCY: TechGroup[] = [
  {
    id: 'communication',
    category: 'Communication and Community',
    items: ['Discord'],
  },
  {
    id: 'gaming',
    category: 'Gaming and Testing',
    items: ['Roblox'],
  },
  {
    id: 'microsoft',
    category: 'Microsoft Office',
    items: [
      'Microsoft Word',
      'Microsoft Excel',
      'Microsoft PowerPoint',
      'Microsoft Teams',
    ],
  },
  {
    id: 'google',
    category: 'Google Workspace',
    items: ['Google Docs', 'Google Sheets', 'Google Drive'],
  },
  {
    id: 'os',
    category: 'Operating System',
    items: ['Windows OS'],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'shs-ict',
    title: 'Senior High School',
    detail: 'Strand: Information and Communications Technology (ICT)',
    timeframe: 'Graduated: June 2022',
  },
  {
    id: 'tesda-css',
    title: 'TESDA Computer Systems Servicing NC II',
    detail: 'Online Training',
    timeframe: '2023',
    note: 'Completed online training coursework (main practical assessment not taken).',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'game-testing-qa',
    title: 'Game Testing & Quality Assurance',
    description:
      'Examples of game testing responsibilities, gameplay testing, bug identification, bug reporting, and quality assurance documentation.',
    url: 'https://github.com/thegoatedara/professional-portfolio/tree/main/game-testing-qa',
    iconKey: 'qa',
  },
  {
    id: 'community-management',
    title: 'Community Management',
    description:
      'Examples of community assistance, Discord communication, moderation support, and staff coordination.',
    url: 'https://github.com/thegoatedara/professional-portfolio/tree/main/community-management',
    iconKey: 'community',
  },
  {
    id: 'ticket-support',
    title: 'Ticket Support',
    description:
      'Examples of Discord ticket handling, player inquiries, customer support communication, and issue escalation.',
    url: 'https://github.com/thegoatedara/professional-portfolio/tree/main/ticket-support',
    iconKey: 'tickets',
  },
  {
    id: 'customer-service',
    title: 'Customer Service',
    description:
      'Examples of customer assistance, written communication, concern handling, and support-related tasks.',
    url: 'https://github.com/thegoatedara/professional-portfolio/tree/main/customer-service',
    iconKey: 'service',
  },
  {
    id: 'admin-data-entry',
    title: 'Administrative Support & Data Entry',
    description:
      'Examples of administrative documentation, data entry, file organization, record keeping, and inventory monitoring.',
    url: 'https://github.com/thegoatedara/professional-portfolio/tree/main/admin-data-entry',
    iconKey: 'admin',
  },
];

export const CONTACT_METHODS: ContactMethod[] = [
  {
    id: 'email',
    label: 'Email',
    displayValue: 'tiaracleofas09@gmail.com',
    href: 'mailto:tiaracleofas09@gmail.com',
    external: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/thegoatedara',
    href: 'https://github.com/thegoatedara',
    external: true,
  },
  {
    id: 'discord',
    label: 'Discord',
    displayValue: 'discord.com/users/thegoated.ara',
    href: 'https://discord.com/users/thegoated.ara',
    external: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    displayValue: 'facebook.com/ar4bellz',
    href: 'https://www.facebook.com/ar4bellz',
    external: true,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    displayValue: 't.me/+639621575494',
    href: 'https://t.me/+639621575494',
    external: true,
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
