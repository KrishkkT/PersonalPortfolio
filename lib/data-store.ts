export interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  description: string
  skills: string[]
  verified: boolean
  status: string
  image: string
  level: string
  hours: string
  category: string
  visible: boolean
  order: number
  createdAt: string
  updatedAt: string
  providerUrl?: string
}

export interface Project {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  category: string
  featured: boolean
  liveUrl: string
  githubUrl: string
  status: string
  visible: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export interface Experience {
  id: string
  year: string
  title: string
  organization: string
  type: string
  achievements: string[]
  skills: string[]
  visible: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export interface HeroSection {
  id: string
  name: string
  title: string
  description: string
  profileImage: string
  statTitle1?: string
  statValue1?: string
  statTitle2?: string
  statValue2?: string
  visible: boolean
  createdAt: string
  updatedAt: string
}

export interface AboutSection {
  id: string
  title: string
  description: string
  profileImage: string
  visible: boolean
  createdAt: string
  updatedAt: string
}

export interface SkillCategory {
  id: string
  title: string
  icon: string
  skills: string[]
  span: string
  visible: boolean
  order: number
  createdAt: string
  updatedAt: string
}

// Static mock data reflecting Krish's real portfolio structure and data
const mockHero: HeroSection = {
  id: "hero-1",
  name: "Krish Thakker",
  title: "Cloud Engineer & Full-Stack Developer",
  description: "I engineer secure, highly-scalable cloud architectures and build pixel-perfect, premium web applications. Specializing in the intersection of Cybersecurity, Cloud Engineering, and modern Full-Stack development.",
  profileImage: "/profile.jpg",
  statTitle1: "Projects Built",
  statValue1: "15+",
  statTitle2: "Certifications",
  statValue2: "5+",
  visible: true,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z"
};

const mockAbout: AboutSection = {
  id: "about-1",
  title: "About Me",
  description: "I am a passionate Cloud Engineer and Full-Stack Developer currently pursuing my B.Tech in Computer Engineering. My expertise spans cloud infrastructure (AWS), web applications (Next.js, TypeScript, Node.js), and cybersecurity. I design and build secure, resilient backend systems alongside highly-responsive, micro-animated user interfaces that deliver exceptional user experiences.",
  profileImage: "/about-profile.jpg",
  visible: true,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z"
};

const mockSkillCategories: SkillCategory[] = [
  {
    id: "cat-1",
    title: "Frontend Engineering",
    icon: "Layout",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
    span: "md:col-span-7",
    visible: true,
    order: 0,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "cat-2",
    title: "Backend & Database",
    icon: "Database",
    skills: ["Node.js", "Express", "Supabase", "PostgreSQL", "REST APIs"],
    span: "md:col-span-5",
    visible: true,
    order: 1,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "cat-3",
    title: "Mobile Development",
    icon: "Smartphone",
    skills: ["React Native", "Expo", "Android Studio"],
    span: "md:col-span-5",
    visible: true,
    order: 2,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "cat-4",
    title: "Cloud & DevOps",
    icon: "Cloud",
    skills: ["Git", "Docker", "AWS", "Vercel", "CI/CD", "Kubernetes"],
    span: "md:col-span-7",
    visible: true,
    order: 3,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  }
];

const mockProjects: Project[] = [
  {
    id: "project-1",
    title: "E-Commerce Cloud Architecture",
    description: "A secure, resilient e-commerce platform deployed on AWS, using serverless components, RDS PostgreSQL, and Stripe integration.",
    image: "/projects/project1.jpg",
    technologies: ["Next.js", "AWS Lambda", "PostgreSQL", "Stripe"],
    category: "Cloud Engineering",
    featured: true,
    liveUrl: "https://krishthakker.in",
    githubUrl: "https://github.com/krishkkt",
    status: "Live",
    visible: true,
    order: 0,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "project-2",
    title: "Real-Time Security Dashboard",
    description: "A real-time network traffic and anomaly detection dashboard displaying security metrics and logs with D3.js visualization.",
    image: "/projects/project2.jpg",
    technologies: ["React", "TypeScript", "Node.js", "D3.js"],
    category: "Cybersecurity",
    featured: true,
    liveUrl: "https://krishthakker.in",
    githubUrl: "https://github.com/krishkkt",
    status: "Live",
    visible: true,
    order: 1,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "project-3",
    title: "WebGL Creative Portfolio",
    description: "An award-winning agency-style portfolio website featuring immersive 3D background elements using Three.js and complex GSAP timeline animations.",
    image: "/projects/project3.jpg",
    technologies: ["Three.js", "GSAP", "React", "Next.js"],
    category: "Creative Dev",
    featured: true,
    liveUrl: "https://krishthakker.in",
    githubUrl: "https://github.com/krishkkt",
    status: "Live",
    visible: true,
    order: 2,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  }
];

const mockExperiences: Experience[] = [
  {
    id: "exp-1",
    year: "May 2024 - Aug 2024",
    title: "Frontend Developer Intern",
    organization: "TechNova Solutions",
    type: "Professional",
    achievements: [
      "Developed and optimized responsive web interfaces using React, Next.js, and Tailwind CSS.",
      "Improved Lighthouse performance scores by 20% through asset optimization, code splitting, and lazy loading.",
      "Collaborated closely with designers to implement custom CSS and Framer Motion micro-animations."
    ],
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Git"],
    visible: true,
    order: 0,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "exp-2",
    year: "2021 - 2025",
    title: "B.Tech in Computer Engineering",
    organization: "Dharmsinh Desai University",
    type: "Education",
    achievements: [
      "Maintained a strong focus on core computer science foundations, including advanced data structures, algorithms, database systems, and networking.",
      "Active core member of the technical coding and cybersecurity club, conducting workshops for juniors."
    ],
    skills: ["Algorithms", "Data Structures", "PostgreSQL", "C++", "Java"],
    visible: true,
    order: 1,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  }
];

const mockCertificates: Certificate[] = [
  {
    id: "cert-1",
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    date: "Aug 2023",
    description: "Validated expertise in developing and maintaining AWS-based applications, deploying serverless functions, and leveraging core services like S3, DynamoDB, and API Gateway.",
    skills: ["AWS", "Serverless", "Cloud Deployment"],
    verified: true,
    status: "Active",
    image: "/certificates/aws.jpg",
    level: "Associate",
    hours: "40h",
    category: "Cloud",
    visible: true,
    order: 0,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "cert-2",
    title: "Google Cybersecurity Professional",
    issuer: "Google",
    date: "Feb 2024",
    description: "Comprehensive training in network security, threat assessment, incident response, Python automation, and security information and event management (SIEM) tools.",
    skills: ["Cybersecurity", "Network Security", "SIEM"],
    verified: true,
    status: "Active",
    image: "/certificates/google-security.jpg",
    level: "Professional",
    hours: "120h",
    category: "Cybersecurity",
    visible: true,
    order: 1,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "cert-3",
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta",
    date: "Dec 2023",
    description: "In-depth specialization covering HTML5, CSS3, JavaScript, React, version control (Git), UX/UI design principles, and frontend application deployment.",
    skills: ["React", "CSS", "UI/UX", "JavaScript"],
    verified: true,
    status: "Active",
    image: "/certificates/meta-frontend.jpg",
    level: "Professional",
    hours: "80h",
    category: "Frontend",
    visible: true,
    order: 2,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  }
];

class DataStore {
  async getHeroSection(): Promise<HeroSection | null> {
    return mockHero;
  }

  async getAboutSection(): Promise<AboutSection | null> {
    return mockAbout;
  }

  async getAllSkillCategories(): Promise<SkillCategory[]> {
    return mockSkillCategories;
  }

  async getAllProjects(includeAll = false): Promise<Project[]> {
    return mockProjects;
  }

  async getAllExperience(includeAll = false): Promise<Experience[]> {
    return mockExperiences;
  }

  async getAllCertificates(includeAll = false): Promise<Certificate[]> {
    return mockCertificates;
  }
}

export const dataStore = new DataStore();
