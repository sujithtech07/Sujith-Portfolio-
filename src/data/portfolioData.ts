export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  roleOrStatus: string;
  description: string;
  contributions: string[];
  technologies: string[];
  accentHue: string;
  isInDevelopment?: boolean;
  recognitionCategories?: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  category: 'highlight' | 'hackathon' | 'community';
  badge: string;
}

export const PERSONAL_INFO = {
  name: 'Sujith S.S.',
  shortName: 'SUJITH S.S.',
  identity: 'Aspiring Software Engineer | AI & Data Science Student | Full-Stack Developer',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'sujithwork25@gmail.com',
  phone: '9994716712',
  linkedin: 'https://linkedin.com/in/sujith-ss-09a356380',
  education: {
    degree: 'B.Tech in Artificial Intelligence and Data Science',
    institution: 'Sri Shakthi Institute of Engineering and Technology, Coimbatore',
    duration: '2025 – Present',
    currentYear: 'Second Year',
  },
  intro:
    'I am an Artificial Intelligence and Data Science student passionate about software engineering, full-stack development, artificial intelligence, machine learning, and data science. I enjoy transforming ideas into practical applications, exploring emerging technologies, solving challenging problems, and building meaningful digital products.',
  aboutParagraphs: [
    'I am an Artificial Intelligence and Data Science undergraduate with a strong interest in software engineering, full-stack development, and applied artificial intelligence.',
    'I enjoy designing and developing technology-driven solutions, transforming ideas into functional applications, and exploring innovative approaches to real-world challenges.',
    'My experience spans web and mobile application development, AI-powered projects, and modern software technologies. I am continuously strengthening my technical expertise through hands-on projects, collaborative experiences, and independent learning.',
    'I aspire to contribute to impactful engineering projects while growing as a versatile software developer.',
  ],
  languages: ['Tamil', 'English', 'Hindi', 'Malayalam'],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    items: ['Python', 'SQL', 'C++'],
  },
  {
    id: 'web',
    title: 'Web Development',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'ai-ds',
    title: 'AI & Data Science',
    items: ['Machine Learning', 'Deep Learning', 'CNN', 'Computer Vision'],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    items: ['Flutter', 'Dart', 'Riverpod', 'GoRouter', 'Dio'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Vercel', 'Google Cloud', 'Supabase', 'Figma', 'Postman'],
  },
  {
    id: 'core',
    title: 'Core Areas',
    items: ['Data Structures & Algorithms', 'API Integration', 'AI/ML Integration'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'thelix-ai',
    number: '01',
    title: 'Thelix AI',
    subtitle: 'AI-Powered Mobile Application',
    roleOrStatus: 'Frontend Lead',
    description:
      'Leading frontend development of an AI-powered mobile application using Flutter and Dart, integrated with a FastAPI backend.',
    contributions: [
      'Implemented state management and authentication flows with Riverpod.',
      'Built navigation using GoRouter.',
      'Implemented secure JWT storage with Flutter Secure Storage.',
      'Followed Material Design 3 principles.',
      'Used Figma for design handoff and Lottie for animations.',
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Riverpod',
      'GoRouter',
      'FastAPI',
      'Flutter Secure Storage',
      'Figma',
      'Lottie',
    ],
    accentHue: '#641E32',
  },
  {
    id: 'datly',
    number: '03',
    title: 'DATLY',
    subtitle: 'Regional-Language AI Data Analyst',
    roleOrStatus: 'NLP & LLM Application',
    description:
      'An NLP and LLM-powered data analyst application that allows users to ask questions about datasets through voice or text in their preferred regional language. The application returns meaningful insights and visualizations, making data analysis more accessible beyond English-speaking users.',
    contributions: [
      'Voice and text querying in preferred regional languages.',
      'Automated insight generation and visual chart responses.',
      'Designed to make data analysis accessible beyond English-speaking users.',
    ],
    technologies: ['NLP', 'LLM', 'Python', 'Data Visualization', 'Voice Interface'],
    accentHue: '#8D4057',
  },
  {
    id: 'nagaram',
    number: '04',
    title: 'Nagaram',
    subtitle: 'Smart Civic Infrastructure Platform',
    roleOrStatus: 'Civic Tech Platform',
    description:
      'A smart civic infrastructure platform connecting streets, citizens, and civic issues to convert problems into actionable insights for smarter city development.',
    contributions: [
      'Connects streets, citizens, and civic issues in one unified flow.',
      'Converts reported civic problems into actionable insights for smarter city development.',
    ],
    technologies: ['Full-Stack Web', 'Civic Data', 'UI/UX'],
    accentHue: '#5A1B2E',
  },
  {
    id: 'ai-robotic-arm',
    number: '05',
    title: 'AI Robotic Arm',
    subtitle: 'CNN-Based Material & Object Recognition',
    roleOrStatus: 'In Development',
    isInDevelopment: true,
    description:
      'Developing an AI-powered robotic arm with a CAD-modeled structure, using CNN-based image classification for material and object recognition.',
    contributions: [
      'CAD-modeled robotic arm mechanical structure.',
      'CNN-based image classification pipeline for material and object recognition.',
    ],
    recognitionCategories: ['Fabric', 'Metal', 'Plastic', 'Wood', 'Glass', 'Other materials'],
    technologies: ['Python', 'CNN', 'Computer Vision', 'Deep Learning', 'CAD'],
    accentHue: '#6E253A',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'kpriet',
    title: 'KPRIET Fiesta – Revenge Rush',
    detail: 'Secured second place in the Microsoft Problem Solving Challenge, demonstrating logical thinking and problem-solving skills.',
    category: 'highlight',
    badge: '2nd Place',
  },
  {
    id: 'orchestrate',
    title: 'HackerRank Orchestrate',
    detail: 'Participated in HackerRank Orchestrate, a 24-hour hackathon to design, build, and ship an agent.',
    category: 'highlight',
    badge: 'Technical Event',
  },
  {
    id: 'etronix',
    title: "ETRONIX'26",
    detail: 'Participated in an intensive 24-hour hackathon, exploring ideas and applying technical skills under real-world constraints.',
    category: 'hackathon',
    badge: '24-Hour Hackathon',
  },
  {
    id: 'promptwars',
    title: 'Google PromptWars',
    detail: 'Explored prompt engineering and AI-driven possibilities through the Google PromptWars event.',
    category: 'hackathon',
    badge: 'Participated',
  },
  {
    id: 'goa-ai',
    title: 'Goa Google AI Hackathon',
    detail: 'Explored AI-focused innovation and opportunities to develop intelligent solutions at the Goa Google AI Hackathon.',
    category: 'hackathon',
    badge: 'Participated',
  },
  {
    id: 'google-bootcamps',
    title: 'Google Developer / AI Boot Camps',
    detail: 'Expanded technical knowledge through developer and AI learning experiences organised by Google.',
    category: 'hackathon',
    badge: 'Participated',
  },
  {
    id: 'google-developer',
    title: 'Google Developer Program',
    detail: 'Explored developer resources, technologies, and learning opportunities within the Google Developer ecosystem.',
    category: 'community',
    badge: 'Developer Community',
  },
  {
    id: 'freelancing',
    title: 'Freelancing',
    detail: 'Started taking on independent client projects — building web apps, automating workflows, and delivering real-world solutions. Freelancing sharpened my ability to understand client needs, manage timelines, and ship production-ready work solo.',
    category: 'highlight',
    badge: 'Independent Work',
  },
  {
    id: 'dream-job',
    title: 'Fighting for My Dream Job',
    detail: 'Every line of code, every late night, every project — it all leads here. I am actively building, learning, and pushing forward with unwavering determination to land the role that matches my ambition. The grind is real, the goal is clear.',
    category: 'highlight',
    badge: 'In Progress',
  },
];

export const COMMUNITIES = [
  {
    id: 'gdg',
    name: 'Google Developer Program',
    role: 'Member',
  },
];

