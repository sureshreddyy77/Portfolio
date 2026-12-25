/**
 * Single source of truth for your portfolio content.
 * Edit these values to personalize your website without touching component code.
 */
export const portfolioData = {
  personal: {
    name: 'Suresh Reddy',
    initials: 'SR',
    role: 'Software Developer',
    tagline: 'Building clean, reliable web experiences with modern engineering.',
    location: 'India',
    availability: 'Open to opportunities',
    email: 'sureshreddyy77@gmail.com',
    about: [
      'I am a developer focused on crafting fast, accessible, and maintainable web applications. I enjoy turning complex problems into clean, intuitive interfaces and thoughtful systems.',
      'Currently sharpening my skills across full-stack development, modern frontend tooling, and scalable backend architecture. Replace this bio with your own story whenever you are ready.',
    ],
    highlights: [
      { label: 'Focus', value: 'Full-Stack Web' },
      { label: 'Based in', value: 'India' },
      { label: 'Status', value: 'Available' },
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
      name: 'LinkedIn',
      label: 'Connect on LinkedIn',
      url: 'https://linkedin.com',
      icon: 'linkedin',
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
      category: 'Frontend',
      description: 'Interfaces, styling, and responsive user experiences.',
      skills: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      description: 'APIs, server logic, and data persistence.',
      skills: ['Node.js', 'Express', 'Python', 'REST APIs', 'PostgreSQL', 'MongoDB'],
    },
    {
      category: 'Tools & Workflow',
      description: 'Version control, deployment, and everyday developer tooling.',
      skills: ['Git', 'GitHub', 'Vite', 'Linux', 'Docker', 'VS Code'],
    },
  ],

  experience: [
    {
      role: 'Your Current or Recent Role',
      organization: 'Company or Organization',
      location: 'City / Remote',
      period: '2025 — Present',
      summary:
        'Describe your key responsibilities, the technologies you worked with, and the impact you made.',
      highlights: [
        'Built and maintained responsive frontend features using React and Tailwind CSS.',
        'Collaborated with teammates to design APIs and improve application performance.',
      ],
    },
    {
      role: 'Internship / Freelance Role',
      organization: 'Team or Client Name',
      location: 'Remote',
      period: '2024 — 2025',
      summary:
        'Add a previous internship, freelance project, or open-source contribution experience here.',
      highlights: [
        'Delivered clean, well-documented code on schedule.',
        'Improved usability and resolved bugs across core user flows.',
      ],
    },
  ],

  education: [
    {
      degree: 'Your Degree / Program',
      institution: 'University or College Name',
      location: 'City, India',
      period: '2022 — 2026',
      summary:
        'Add your major, GPA (optional), relevant coursework, clubs, or academic achievements.',
      highlights: [
        'Core focus: Data Structures, Algorithms, Web Development, and Databases.',
      ],
    },
  ],
}
