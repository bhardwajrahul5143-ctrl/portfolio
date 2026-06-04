export const siteConfig = {
  name: 'Rahul Bhardwaj',
  title: 'Full Stack Developer & Product Designer',
  tagline: 'Crafting premium digital experiences that convert visitors into opportunities.',
  email: 'rahul.bhardwaj@email.com',
  phone: '+1 (555) 123-4567',
  whatsapp: '15551234567',
  location: 'San Francisco, CA',
  availability: 'Open to opportunities',
  availabilityStatus: 'available',
  resumeUrl: '/assets/resume.pdf',
  social: {
    github: 'https://github.com/yourprofile',
    linkedin: 'https://linkedin.com/in/yourprofile',
    twitter: 'https://twitter.com/yourprofile',
    dribbble: 'https://dribbble.com/yourprofile',
  },
  seo: {
    url: 'https://yourdomain.com',
    description:
      'Premium personal brand platform of Rahul Bhardwaj — Full Stack Developer showcasing projects, skills, achievements, and experience for recruiters and clients.',
    keywords:
      'portfolio, full stack developer, react developer, UI/UX designer, freelancer, personal brand',
    ogImage: '/assets/og-image.jpg',
  },
};

export const heroRoles = [
  'Full Stack Developer',
  'UI/UX Designer',
  'Product Strategist',
  'Freelance Consultant',
];

export const aboutContent = {
  bio: 'I blend engineering precision with design sensibility to build products that feel effortless and perform flawlessly. Over 4+ years, I have shipped web apps for startups and enterprise teams — always with accessibility, SEO, and business impact in mind.',
  objective:
    'Seeking roles where I can lead end-to-end product delivery, mentor emerging talent, and push the boundaries of modern web experiences.',
  mission:
    'To create digital products that empower people — beautiful on the surface, robust underneath, and measurable in impact.',
  strengths: [
    'Product-minded engineering',
    'Design systems & UI polish',
    'Performance optimization',
    'Cross-functional leadership',
    'Client communication',
    'Rapid prototyping',
  ],
};

export const journeyTimeline = [
  {
    year: '2025',
    type: 'Certification',
    title: 'AWS Certified Developer – Associate',
    org: 'Amazon Web Services',
    description: 'Cloud architecture, serverless, and deployment at scale.',
  },
  {
    year: '2024',
    type: 'Achievement',
    title: 'Best Innovation Project — Tech Summit',
    org: 'Regional Hackathon',
    description: 'Led a team of 4 to build an AI-powered analytics tool in 48 hours.',
  },
  {
    year: '2024',
    type: 'Internship',
    title: 'Software Engineering Intern',
    org: 'NovaTech Solutions',
    description: 'Built React dashboards used by 10K+ daily active users.',
  },
  {
    year: '2023',
    type: 'Education',
    title: 'B.S. Computer Science — Graduated with Honors',
    org: 'State University of Technology',
    description: "GPA 3.8/4.0 · Dean's List · Software Engineering focus.",
  },
  {
    year: '2022',
    type: 'Certification',
    title: 'Meta Front-End Developer Professional',
    org: 'Coursera',
    description: 'Advanced React, testing, and responsive design patterns.',
  },
  {
    year: '2021',
    type: 'Growth',
    title: 'First Freelance Client Project',
    org: 'Independent',
    description: 'Delivered e-commerce MVP that generated $50K in first-quarter revenue.',
  },
];

export const skillsData = {
  frontend: [
    { name: 'React / Next.js', level: 95 },
    { name: 'TypeScript', level: 90 },
    { name: 'Tailwind CSS', level: 92 },
    { name: 'HTML / CSS', level: 98 },
  ],
  backend: [
    { name: 'Node.js / Express', level: 88 },
    { name: 'Python / FastAPI', level: 82 },
    { name: 'PostgreSQL', level: 85 },
    { name: 'REST / GraphQL', level: 87 },
  ],
  design: [
    { name: 'Figma', level: 90 },
    { name: 'Design Systems', level: 88 },
    { name: 'Prototyping', level: 85 },
    { name: 'Brand Identity', level: 80 },
  ],
  tools: [
    { name: 'Git / GitHub', level: 95 },
    { name: 'Docker', level: 78 },
    { name: 'AWS', level: 80 },
    { name: 'CI/CD', level: 82 },
  ],
};

export const projects = [
  {
    id: 1,
    title: 'Luxe Commerce Platform',
    description:
      'Premium e-commerce experience with Stripe payments, real-time inventory, and conversion-optimized checkout flow.',
    image: '/assets/project-1.svg',
    category: 'Full Stack',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    achievements: ['40% faster checkout', 'Mobile conversion +28%'],
    stats: { users: '12K+', rating: '4.9', uptime: '99.9%' },
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    id: 2,
    title: 'FlowTask — Team Productivity',
    description:
      'Real-time collaborative task management with drag-and-drop boards, offline PWA support, and team analytics.',
    image: '/assets/project-2.svg',
    category: 'Frontend',
    technologies: ['React', 'Firebase', 'Redux', 'PWA'],
    achievements: ['500+ teams onboarded', 'Sub-100ms sync latency'],
    stats: { users: '8K+', rating: '4.8', uptime: '99.7%' },
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    id: 3,
    title: 'Insight Analytics Dashboard',
    description:
      'Enterprise data visualization platform with custom D3 charts, role-based access, and export capabilities.',
    image: '/assets/project-3.svg',
    category: 'Backend',
    technologies: ['Vue.js', 'Python', 'PostgreSQL', 'D3.js'],
    achievements: ['Query time reduced 60%', 'Used by 3 enterprise clients'],
    stats: { users: '2K+', rating: '4.9', uptime: '99.95%' },
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    id: 4,
    title: 'Brand Studio Landing',
    description:
      'Award-winning marketing site with scroll animations, CMS integration, and Lighthouse 100 performance score.',
    image: '/assets/project-1.svg',
    category: 'Design',
    technologies: ['Next.js', 'Framer Motion', 'Sanity CMS'],
    achievements: ['Awwwards honorable mention', '100 Lighthouse score'],
    stats: { users: '50K+', rating: '5.0', uptime: '100%' },
    github: 'https://github.com',
    demo: 'https://example.com',
  },
];

export const achievements = [
  { label: 'Certifications Earned', value: 8, suffix: '+' },
  { label: 'Awards & Honors', value: 5, suffix: '' },
  { label: 'Hackathons Won', value: 3, suffix: '' },
  { label: 'Workshops Led', value: 12, suffix: '+' },
];

export const achievementItems = [
  { type: 'Certification', title: 'AWS Developer Associate', org: 'AWS · 2025' },
  { type: 'Award', title: 'Best Innovation Project', org: 'Tech Summit · 2024' },
  { type: 'Hackathon', title: '1st Place — CodeFest', org: 'National · 2023' },
  { type: 'Workshop', title: 'Advanced React Patterns Speaker', org: 'DevCommunity · 2024' },
  { type: 'Leadership', title: 'Tech Club President', org: 'University · 2022–2023' },
  { type: 'Competition', title: '2nd Place — Coding Challenge', org: 'CodeNation · 2023' },
];

export const experience = [
  {
    role: 'Senior Frontend Developer',
    company: 'NovaTech Solutions',
    period: '2024 — Present',
    type: 'Full-time',
    responsibilities: [
      'Lead React architecture for customer-facing dashboards',
      'Mentor 3 junior developers and conduct code reviews',
      'Improve Core Web Vitals by 45% across product suite',
    ],
    impact: 'Reduced page load from 3.2s to 1.4s · Increased user retention 22%',
  },
  {
    role: 'Full Stack Developer',
    company: 'Freelance / Independent',
    period: '2022 — 2024',
    type: 'Freelance',
    responsibilities: [
      'Delivered 15+ client projects across e-commerce and SaaS',
      'Managed end-to-end delivery from discovery to deployment',
      'Built reusable component libraries for repeat clients',
    ],
    impact: '100% client satisfaction · $120K+ total project value',
  },
  {
    role: 'Software Engineering Intern',
    company: 'StartupLab Inc.',
    period: 'Summer 2023',
    type: 'Internship',
    responsibilities: [
      'Developed REST APIs and integrated third-party services',
      'Collaborated with design team on UI implementation',
      'Participated in agile sprints and daily standups',
    ],
    impact: 'Shipped 2 major features adopted by 5K+ users in first month',
  },
];

export const recruiterSummary = {
  skills: ['React', 'TypeScript', 'Node.js', 'UI/UX', 'AWS', 'PostgreSQL'],
  highlights: [
    '4+ years building production web applications',
    'Strong portfolio with measurable business impact',
    'Available for full-time, contract, and freelance',
    'Authorized to work · Open to relocation',
  ],
};

export const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Product Manager, NovaTech',
    avatar: 'SC',
    quote:
      'Rahul consistently delivers beyond expectations. Their ability to translate complex requirements into elegant, performant interfaces is exceptional.',
  },
  {
    name: 'Marcus Williams',
    role: 'CEO, StartupLab',
    avatar: 'MW',
    quote:
      'One of the most talented developers we have worked with. Rahul brought our vision to life and exceeded every deadline.',
  },
  {
    name: 'Dr. Emily Rodriguez',
    role: 'Mentor & Professor',
    avatar: 'ER',
    quote:
      'A rare combination of technical depth and design intuition. Rahul stands out among peers for initiative and leadership.',
  },
];

export const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#journey', label: 'Journey' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#experience', label: 'Experience' },
  { href: '#recruiter', label: 'Recruiter' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
];
