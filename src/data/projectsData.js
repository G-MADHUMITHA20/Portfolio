/**
 * Central editable data file for Featured Projects.
 *
 * - Add your real `githubUrl` and `liveUrl` values when ready.
 * - Leave `liveUrl` empty ('') to display a disabled "Coming Soon" button.
 * - Leave `githubUrl` empty ('') to keep the GitHub button disabled without a fake link.
 * - Optionally set `thumbnail: { src: '/images/project.png', alt: '...' }` to display a screenshot.
 * - Append new objects to the `projects` array to add more projects automatically.
 */
export const projectsSectionMeta = {
  index: '04',
  eyebrow: 'Projects',
  title: 'Selected software & full-stack builds.',
  description:
    'Full-stack applications engineered with real-time event streaming, structured APIs, database persistence, and AI-assisted workflows.',
};

export const projectsData = [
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
    schematic: {
      badge: 'SSE + Pub/Sub Pipeline',
      nodes: [
        { label: 'Client UI', detail: 'React · TypeScript' },
        { label: 'API Server', detail: 'Go · Gin · Auth' },
        { label: 'Live Stream', detail: 'Redis Pub/Sub · SSE' },
        { label: 'Persistence', detail: 'MongoDB · Render' },
      ],
    },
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
    schematic: {
      badge: 'AI Triage & SLA Engine',
      nodes: [
        { label: 'Complaint Portal', detail: 'React · Vite · RBAC' },
        { label: 'Duplicate Check', detail: 'Gemma API' },
        { label: 'Auto-Assignment', detail: 'Type · Availability · Load' },
        { label: 'Tracking & SLA', detail: 'Node · Express · MongoDB' },
      ],
    },
  },
];
