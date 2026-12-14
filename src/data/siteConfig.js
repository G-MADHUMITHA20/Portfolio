export const siteConfig = {
  profile: {
    // Replace these placeholders with your personal details
    name: 'Your Name',
    initials: 'YN',
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Sri Sairam Institute of Technology',
    role: 'Aspiring Full Stack Developer',
    focus: 'Software Development & Practical Web Applications',
    availability: 'Open to Software & Full Stack Opportunities',
    email: 'your.email@example.com',
    phone: '+91 00000 00000',
    // To enable direct PDF download, place your file in public/ (e.g. public/resume.pdf)
    // and set href: '/resume.pdf', download: true
    resume: {
      href: '#resume',
      download: false,
      fileName: 'Resume.pdf',
    },
  },

  navigation: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'achievements', label: 'Achievements', href: '#achievements' },
    { id: 'resume', label: 'Resume', href: '#resume' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],

  socialLinks: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/your-profile',
      href: 'https://linkedin.com/in/your-profile',
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/your-username',
      href: 'https://github.com/your-username',
      external: true,
    },
    {
      id: 'coding',
      label: 'Coding Profile',
      handle: 'leetcode.com/u/your-handle',
      href: 'https://leetcode.com/u/your-handle',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'your.email@example.com',
      href: 'mailto:your.email@example.com',
      external: false,
    },
  ],

  hero: {
    eyebrow: 'Computer Science & Engineering · Sri Sairam Institute of Technology',
    description:
      'Aspiring Full Stack Developer interested in software development and building practical, maintainable applications from front to back.',
    primaryCta: {
      label: 'Explore My Work',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Download Resume',
    },
  },

  about: {
    index: '01',
    eyebrow: 'About Me',
    title: 'Engineering foundations paired with practical full-stack execution.',
    leadStatement:
      'I am a Computer Science and Engineering student at Sri Sairam Institute of Technology, focused on software development and building practical applications that solve real problems.',
    paragraphs: [
      'My academic foundation in Computer Science shapes how I approach software—combining structured problem-solving with hands-on full-stack development experience across user interfaces, backend logic, and data workflows.',
      'Through internship exposure and active participation in IEEE activities, I continue to refine my engineering discipline, collaborate in technical environments, and deepen my interest in building dependable, real-world software.',
    ],
    pillars: [
      {
        index: '01',
        icon: 'graduation',
        title: 'CS Engineering Background',
        description:
          'Pursuing Computer Science and Engineering at Sri Sairam Institute of Technology with a focus on core software principles.',
      },
      {
        index: '02',
        icon: 'layers',
        title: 'Full-Stack Development',
        description:
          'Hands-on experience building end-to-end web applications across responsive frontends and structured backend services.',
      },
      {
        index: '03',
        icon: 'briefcase',
        title: 'Internship Exposure',
        description:
          'Applied classroom fundamentals in practical engineering settings, gaining familiarity with real project workflows.',
      },
      {
        index: '04',
        icon: 'cpu',
        title: 'IEEE & Technical Interests',
        description:
          'Active participant in IEEE activities alongside ongoing academic and technical exploration in software development.',
      },
    ],
  },

  education: {
    index: '02',
    eyebrow: 'Education',
    title: 'Academic progression & milestones.',
    description:
      'Formal grounding in Computer Science and Engineering following strong academic performance in secondary and higher secondary studies.',
    entries: [
      {
        id: 'ssit',
        institution: 'Sri Sairam Institute of Technology, Chennai',
        duration: '2024–2028',
        primaryMetric: {
          label: 'CGPA',
          value: '9.31/10',
        },
        credential: 'B.E. Computer Science and Engineering',
        status: 'Current',
      },
      {
        id: 'sai-school',
        institution: 'Sai Matriculation Higher Secondary School, Chennai',
        duration: '2022 – 2024',
        milestones: [
          {
            label: 'Higher Secondary (12th Grade)',
            year: '2024',
            score: '92.33%',
          },
          {
            label: 'Secondary School (10th Grade)',
            year: '2022',
            score: '99%',
          },
        ],
      },
    ],
  },

  experience: {
    index: '03',
    eyebrow: 'Experience',
    title: 'Internship timeline & engineering practice.',
    description:
      'Hands-on software and web development internships focused on internal operational tooling and interactive frontend applications.',
    entries: [
      {
        id: 'solidpro',
        identity: 'solidpro',
        monogram: 'SP',
        role: 'Digital Transformation Intern',
        company: 'SolidPro Engineering Support Private Limited',
        duration: 'June 2026',
        technologies: ['React', 'FastAPI', 'PostgreSQL'],
        responsibilities: [
          'Contributed to an Intern Management System using React, FastAPI, and PostgreSQL to streamline intern onboarding, record management, and progress tracking.',
          'Collaborated on a Testing Tracker Application to manage test requests, project assignments, testing schedules, and release deadlines.',
        ],
      },
      {
        id: 'oasis',
        identity: 'oasis',
        monogram: 'OI',
        role: 'Web Development Intern',
        company: 'Oasis Infobyte',
        duration: 'October 5, 2025 – November 15, 2025',
        technologies: ['HTML', 'CSS', 'JavaScript', 'Local Storage'],
        responsibilities: [
          'Designed responsive web pages, login interfaces, and portfolio websites using HTML, CSS, and JavaScript.',
          'Built PointIT, a Dynamic Notes App with categorized note management and create, view, and delete functionality, using Local Storage to persist notes across browser sessions.',
        ],
      },
    ],
  },

  skills: {
    index: '05',
    eyebrow: 'Technical Skills',
    title: 'Languages, stack & engineering fundamentals.',
    description:
      'Core programming languages, full-stack web technologies, databases, developer tooling, and foundational CS concepts.',
    categories: [
      {
        id: 'languages',
        index: '01',
        icon: 'code',
        title: 'Programming Languages',
        items: ['C', 'Python', 'Java', 'JavaScript'],
      },
      {
        id: 'web',
        index: '02',
        icon: 'globe',
        title: 'Web Technologies',
        items: ['HTML5', 'CSS3', 'React.js', 'Next.js', 'Node.js', 'Express.js'],
      },
      {
        id: 'databases',
        index: '03',
        icon: 'database',
        title: 'Databases',
        items: ['MySQL', 'MongoDB'],
      },
      {
        id: 'tools',
        index: '04',
        icon: 'wrench',
        title: 'Tools',
        items: ['Git', 'GitHub', 'Visual Studio Code'],
      },
      {
        id: 'concepts',
        index: '05',
        icon: 'cpu',
        title: 'Core Concepts',
        items: [
          'Data Structures and Algorithms',
          'Object Oriented Programming',
          'Database Management Systems',
        ],
      },
      {
        id: 'soft',
        index: '06',
        icon: 'users',
        title: 'Soft Skills',
        items: [
          'Teamwork',
          'Problem Solving',
          'Time Management',
          'Critical Thinking',
        ],
      },
    ],
  },

  achievementsSection: {
    index: '06',
    eyebrow: 'Recognition & Credentials',
    title: 'Certifications & achievements.',
    description:
      'Verified training programs, multi-platform technical coursework, and competitive hackathon and creative recognitions.',
    achievements: [
      {
        id: 'hackathon',
        tag: 'Second Prize',
        title: 'Inter-College Hackathon',
        detail: 'Second Prize — Inter-College Hackathon.',
      },
      {
        id: 'artathon',
        tag: 'Runner-Up · 2025',
        title: 'National-Level Artathon & Writathon',
        detail: 'Runner-Up — National-Level Artathon & Writathon (2025).',
      },
    ],
    certifications: [
      {
        id: 'tcs-ion',
        issuer: 'TCS iON',
        title: 'TCS iON Career Edge — Young Professional.',
      },
      {
        id: 'google-startups',
        issuer: 'Google for Startups',
        title: 'Google for Startups — Startup School: Prompt to Prototype.',
      },
      {
        id: 'platforms',
        issuer: 'NPTEL · Cisco · Coursera · Learnathon',
        title: 'Completed professional courses on NPTEL, Cisco, Coursera and Learnathon.',
      },
    ],
  },

  activitiesSection: {
    index: '07',
    eyebrow: 'Extracurricular Activities',
    title: 'IEEE leadership & campus involvement.',
    description:
      'Active contribution to technical publishing, event coordination, and student engineering initiatives.',
    organization: 'IEEE Student Branch',
    entries: [
      {
        id: 'forby-series',
        index: '01',
        icon: 'pen',
        role: 'Co-Leader and Content Writer',
        context: 'IEEE Student Branch — ForBy Series',
        summary: 'Co-Leader and Content Writer, IEEE Student Branch — ForBy Series.',
      },
      {
        id: 'ieee-events',
        index: '02',
        icon: 'calendar',
        role: 'Event Coordinator',
        context: 'IEEE Technical Events & College Symposiums',
        summary: 'Organized and coordinated IEEE technical events and college symposiums.',
      },
    ],
  },

  resumeSection: {
    index: '08',
    eyebrow: 'Resume',
    title: 'Curriculum vitae & document preview.',
    description:
      'Preview the full resume directly in the browser or download a PDF copy.',
    // Central file path configuration — place your PDF at public/resume.pdf
    fileUrl: '/resume.pdf',
    publicPath: 'public/resume.pdf',
    downloadFileName: 'My_Resume.pdf',
  },

  contactSection: {
    index: '09',
    eyebrow: 'Contact',
    title: "Let's connect & build together.",
    description:
      'Reach out directly for software engineering internships, full-stack collaborations, or project inquiries.',
    note: 'Replace the placeholder email, phone number, and profile URLs in src/data/siteConfig.js with your details.',
  },
};
