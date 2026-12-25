/**
 * Single source of truth for your portfolio content.
 * Edit these values as you learn new skills, join clubs, or build projects.
 */
export const portfolioData = {
  personal: {
    name: 'Suresh Reddy',
    initials: 'SR',
    role: 'B.Tech CSE (Data Science) Student',
    tagline:
      '1st-year student at RGMCET, Nandyal — building strong foundations in Python, mathematics, and data science.',
    location: 'Nandyal, AP, India',
    availability: 'Open to learning & collaborations',
    email: 'sureshreddyy77@gmail.com',
    about: [
      'I am a 1st-year B.Tech Computer Science and Engineering (Data Science) student at Rajeev Gandhi Memorial College of Engineering and Technology (RGMCET), Nandyal (Batch 2026–2030).',
      'Right now, I know Python and am focusing on strengthening my core fundamentals in programming, engineering mathematics, and problem solving as I grow into data science and software development.',
    ],
    highlights: [
      { label: 'College', value: 'RGMCET, Nandyal' },
      { label: 'Program', value: 'B.Tech CSE (DS)' },
      { label: 'Batch', value: '2026 — 2030' },
    ],
  },

  socials: [
    {
      name: 'GitHub',
      label: '@sureshreddyy77',
      url: 'https://github.com/sureshreddyy77',
      icon: 'github',
    },
    {
      name: 'Email',
      label: 'sureshreddyy77@gmail.com',
      url: 'mailto:sureshreddyy77@gmail.com',
      icon: 'mail',
    },
  ],

  skillGroups: [
    {
      category: 'Programming',
      description: 'What I currently know and use to practice problem solving.',
      status: 'current',
      skills: ['Python'],
    },
    {
      category: 'Data Science & Math Core',
      description: 'Foundational subjects from my 1st-year B.Tech CSE (DS) curriculum.',
      status: 'learning',
      skills: ['Linear Algebra & Calculus', 'Data Structures', 'Differential Equations'],
    },
    {
      category: 'Exploring Next',
      description: 'Upcoming skills on my learning roadmap during college.',
      status: 'learning',
      skills: ['Git & GitHub', 'Statistics', 'Data Analysis'],
    },
  ],

  education: [
    {
      degree: 'B.Tech in Computer Science & Engineering (Data Science)',
      institution: 'Rajeev Gandhi Memorial College of Engineering and Technology (RGMCET)',
      meta: 'Autonomous · Affiliated to JNTUA · NAAC A+',
      location: 'Nandyal, Andhra Pradesh',
      period: '2026 — 2030',
      summary:
        'Currently in my 1st year, building a strong foundation in programming, engineering mathematics, and computer science under the RGM-R23 curriculum.',
      highlights: [
        'Sem I: Introduction to Programming, Linear Algebra & Calculus, Engineering Physics, BEEE, Communicative English + Labs.',
        'Sem II: Data Structures, Differential Equations & Vector Calculus, Chemistry, Engineering Graphics, IT Workshop + Labs.',
      ],
    },
  ],

  milestones: [
    {
      title: 'Started B.Tech CSE (Data Science)',
      organization: 'RGMCET, Nandyal',
      location: 'Nandyal, Andhra Pradesh',
      period: '2026',
      summary:
        'Began my undergraduate journey in Computer Science & Engineering with a specialization in Data Science.',
      highlights: [
        'Building consistent habits in Python programming and engineering math.',
      ],
    },
    {
      title: 'Launched Personal Portfolio',
      organization: 'GitHub · sureshreddyy77/Portfolio',
      location: 'Online',
      period: '2026',
      summary:
        'Created and published my first personal portfolio website to document my learning journey as I progress through college.',
      highlights: [
        'Planned to grow over time with coursework projects, skills, and achievements.',
      ],
    },
  ],
}
