/**
 * Single source of truth for your portfolio content.
 * Edit these values as you learn new skills, join clubs, or build projects.
 */
export const portfolioData = {
  personal: {
    name: 'Suresh Reddy',
    firstName: 'Suresh',
    lastName: 'Reddy',
    initials: 'SR',
    role: 'B.Tech CSE (Data Science) Student',
    tagline:
      '1st-year student at RGMCET, Nandyal — building strong foundations in Python, mathematics, and data science.',
    location: 'Nandyal, Andhra Pradesh',
    timezone: 'IST · UTC+5:30',
    availability: 'Open to learning & collaborations',
    email: 'sureshreddyy77@gmail.com',
    about: [
      'I am a 1st-year B.Tech Computer Science and Engineering (Data Science) student at Rajeev Gandhi Memorial College of Engineering and Technology (RGMCET), Nandyal (Batch 2026–2030).',
      'Right now, I know Python and am focused on strengthening my core fundamentals in programming, engineering mathematics, and problem solving as I grow into data science and software development.',
    ],
    highlights: [
      { label: 'Institution', value: 'RGMCET, Nandyal', detail: 'Autonomous · JNTUA' },
      { label: 'Program', value: 'B.Tech CSE (DS)', detail: 'Data Science specialization' },
      { label: 'Batch', value: '2026 — 2030', detail: 'Currently in 1st Year' },
    ],
    badges: ['Autonomous', 'JNTUA Affiliated', 'NAAC A+'],
  },

  socials: [
    {
      name: 'GitHub',
      label: '@sureshreddyy77',
      description: 'Code & learning repositories',
      url: 'https://github.com/sureshreddyy77',
      icon: 'github',
    },
    {
      name: 'Instagram',
      label: '@suresh.reddy7',
      description: 'Say hi or connect casually',
      url: 'https://instagram.com/suresh.reddy7',
      icon: 'instagram',
    },
    {
      name: 'Email',
      label: 'sureshreddyy77@gmail.com',
      description: 'Direct inbox — click to copy',
      url: 'mailto:sureshreddyy77@gmail.com',
      icon: 'mail',
    },
  ],

  marqueeItems: [
    'B.Tech CSE (Data Science)',
    'RGMCET · Nandyal',
    'Batch 2026 — 2030',
    'Python Foundations',
    'RGM-R26 Curriculum',
    'Linear Algebra & Calculus',
    'Data Structures Ahead',
    'Open to Collaborations',
  ],

  skillGroups: [
    {
      id: 'programming',
      category: 'Programming',
      description: 'What I currently know and use to practice problem solving.',
      status: 'current',
      badge: 'Known',
      icon: 'code',
      skills: [
        {
          name: 'Python',
          note: 'My primary programming language right now — building logic, loops, functions, and clean problem-solving habits.',
        },
      ],
    },
    {
      id: 'math-core',
      category: 'Data Science & Math Core',
      description: 'Foundational subjects from my 1st-year B.Tech CSE (DS) curriculum.',
      status: 'learning',
      badge: 'Learning',
      icon: 'sigma',
      skills: [
        { name: 'Linear Algebra & Calculus' },
        { name: 'Data Structures' },
        { name: 'Differential Equations' },
      ],
    },
    {
      id: 'next-up',
      category: 'Exploring Next',
      description: 'Upcoming skills on my learning roadmap during college.',
      status: 'learning',
      badge: 'Next Up',
      icon: 'compass',
      skills: [
        { name: 'Git & GitHub' },
        { name: 'Statistics' },
        { name: 'Data Analysis' },
      ],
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
        'Currently in my 1st year, building a strong foundation in programming, engineering mathematics, and computer science under the RGM-R26 curriculum.',
      semesters: [
        {
          id: 'sem-1',
          label: 'Semester I',
          subjects: [
            'Introduction to Programming',
            'Linear Algebra & Calculus',
            'Engineering Physics',
            'Basic Electrical & Electronics Engg.',
            'Communicative English',
            'Programming & Physics Labs',
          ],
        },
        {
          id: 'sem-2',
          label: 'Semester II',
          subjects: [
            'Data Structures',
            'Differential Equations & Vector Calculus',
            'Engineering Chemistry',
            'Engineering Graphics',
            'Basic Civil & Mechanical Engg.',
            'IT Workshop & Data Structures Lab',
          ],
        },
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
