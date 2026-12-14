/**
 * Central Portfolio Configuration
 *
 * Edit `portfolioData.personal` below to update your name, email, phone,
 * location, LinkedIn, and GitHub across the entire website.
 */
export const portfolioData = {
  personal: {
    name: 'MADHUMITHA G',
    email: 'sit24cs030@sairamtap.edu.in',
    phone: '9952713963',
    location: 'Chennai',
    linkedin:
      'https://www.linkedin.com/in/madhumitha-g-a72137328?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    github: 'https://github.com/G-MADHUMITHA20',
  },

  profile: {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Sri Sairam Institute of Technology',
    role: 'Aspiring Full Stack Developer',
    focus: 'Software Development & Practical Web Applications',
    availability: 'Open to Software & Full Stack Opportunities',
    // To enable direct PDF download from Hero, set href: '/resume.pdf', download: true
    resume: {
      href: '#resume',
      download: false,
      fileName: 'My_Resume.pdf',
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

  hero: {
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
    heading: 'About Me',
    leadStatementSuffix:
      'a Computer Science and Engineering student at Sri Sairam Institute of Technology, focused on software development and building practical applications that solve real problems.',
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
    heading: 'Education',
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
    heading: 'Experience',
    subtitle: 'Internship',
    entries: [
      {
        id: 'solidpro',
        identity: 'solidpro',
        role: 'Digital Transformation Intern',
        company: 'SolidPro Engineering Support Private Limited',
        duration: 'June 2026',
        technologies: ['React', 'FastAPI', 'PostgreSQL'],
        responsibilities: [
          'Contributed to an Intern Management System using React, FastAPI, and PostgreSQL to streamline intern onboarding, record management, and progress tracking.',
          'Collaborated on a Testing Tracker Application to manage test requests, project assignments, testing schedules, and release deadlines.',
        ],
        documents: [
          {
            id: 'offer-letter',
            label: 'View Offer Letter',
            url: '/documents/solidpro-offer-letter.pdf',
          },
          {
            id: 'certificate',
            label: 'View Certificate',
            url: '/documents/solidpro-certificate.pdf',
          },
        ],
      },
      {
        id: 'oasis',
        identity: 'oasis',
        role: 'Web Development Intern',
        company: 'Oasis Infobyte',
        duration: 'October 5, 2025 – November 15, 2025',
        technologies: ['HTML', 'CSS', 'JavaScript', 'Local Storage'],
        responsibilities: [
          'Designed responsive web pages, login interfaces, and portfolio websites using HTML, CSS, and JavaScript.',
          'Built PointIT, a Dynamic Notes App with categorized note management and create, view, and delete functionality, using Local Storage to persist notes across browser sessions.',
        ],
        documents: [
          {
            id: 'offer-letter',
            label: 'View Offer Letter',
            url: '/documents/oasis-offer-letter.pdf',
          },
          {
            id: 'certificate',
            label: 'View Certificate',
            url: '/documents/oasis-certificate.pdf',
          },
        ],
      },
    ],
  },

  projectsSection: {
    index: '04',
    eyebrow: 'Projects',
    title: 'Selected software & full-stack builds.',
    description:
      'Select a project card to inspect full architectural details, contributions, and links.',
    // Add your real `githubUrl` and `liveUrl` values when ready.
    // Leave empty ('') to display a disabled "Coming Soon" button.
    // Optionally set `thumbnail: { src: '/images/project.png', alt: '...' }`.
    items: [
      {
        id: 'livepoll',
        index: '01',
        name: 'LivePoll',
        subtitle: 'Real-Time Polling Web Application',
        description:
          'Developed a full-stack real-time polling application with authentication, poll creation and scheduling, and public voting through unique shareable links.',
        technologies: [
          'React.js',
          'TypeScript',
          'Go',
          'Gin',
          'MongoDB',
          'Redis',
        ],
        contributions: [
          'Configured Redis Pub/Sub and Server-Sent Events (SSE) for live voting results without page refreshes.',
          'Implemented duplicate-voting prevention.',
          'Deployed using Render.',
        ],
        githubUrl: '',
        liveUrl: '',
        thumbnail: null,
      },
      {
        id: 'fixit',
        index: '02',
        name: 'FixIt',
        subtitle: 'AI Campus Maintenance System',
        description:
          'Implemented a campus maintenance platform for students and staff to register complaints, with role-based access, issue tracking, and Service Level Agreement (SLA) management.',
        technologies: [
          'React.js',
          'Vite',
          'Node.js',
          'Express.js',
          'MongoDB',
          'Mongoose',
          'Gemma API',
        ],
        contributions: [
          'Integrated Gemma AI for duplicate complaint detection.',
          'Implemented automatic technician assignment based on issue type, availability and workload.',
        ],
        githubUrl: '',
        liveUrl: '',
        thumbnail: null,
      },
    ],
  },

  skills: {
    index: '05',
    heading: 'Technical Skills',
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
    heading: 'Certifications & Achievements',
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
        title:
          'Completed professional courses on NPTEL, Cisco, Coursera and Learnathon.',
      },
    ],
  },

  activitiesSection: {
    index: '07',
    heading: 'Extracurricular Activities',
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
        summary:
          'Organized and coordinated IEEE technical events and college symposiums.',
      },
    ],
  },

  resumeSection: {
    index: '08',
    heading: 'Resume',
    description:
      'Preview the full resume directly in the browser or download a PDF copy.',
    // Central file path configuration — place your PDF at public/resume.pdf
    fileUrl: '/resume.pdf',
    downloadFileName: 'My_Resume.pdf',
  },

  contactSection: {
    index: '09',
    heading: 'Contact',
    subtitle: "Let's Connect and Build Together",
    description:
      'Reach out directly for software internship, full stack collaboration and project inquiries.',
  },
};

function formatDisplayHandle(url) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    const path = parsed.pathname.replace(/\/$/, '');
    return `${host}${path}`;
  } catch {
    return url;
  }
}

/**
 * Derives active social/contact link items from `portfolioData.personal`
 * so personal links are maintained in one place and hidden when empty.
 */
export function getSocialLinks(personal = portfolioData.personal) {
  const links = [];

  if (personal.linkedin?.trim()) {
    const href = personal.linkedin.trim();
    links.push({
      id: 'linkedin',
      label: 'LinkedIn',
      handle: formatDisplayHandle(href),
      href,
      external: true,
    });
  }

  if (personal.github?.trim()) {
    const href = personal.github.trim();
    links.push({
      id: 'github',
      label: 'GitHub',
      handle: formatDisplayHandle(href),
      href,
      external: true,
    });
  }

  if (personal.email?.trim()) {
    const email = personal.email.trim();
    links.push({
      id: 'email',
      label: 'Email',
      handle: email,
      href: `mailto:${email}`,
      external: false,
    });
  }

  return links;
}
