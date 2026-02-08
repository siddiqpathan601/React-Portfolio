// Portfolio data for Siddiq Pathan
export const portfolioData = {
  hero: {
    name: 'Pathan Siddiq',
    title: 'Full-Stack Developer',
    experience: '2+ Years',
    tagline: 'Building scalable, maintainable, and real-world web applications.',
    cta: {
      primary: 'View Projects',
      secondary: 'Download Resume',
    },
  },
  about: {
    intro: `I'm a Full-Stack Developer with 2+ years of hands-on experience building production-grade web applications. I specialize in translating complex requirements into clean, maintainable, and scalable solutions.`,
    details: [
      'Strong fundamentals in JavaScript (ES6+), React, and backend development with Node.js and Express',
      'Experienced in building RESTful APIs with proper error handling, authentication, and real-world constraints',
      'Deep understanding of client-server architecture, HTTP/HTTPS, and system design principles',
      'Focus on edge cases, failure scenarios, and building reliable systems that handle real-world complexity',
      'Proficient in debugging, performance optimization, and translating business logic into maintainable code',
      'Passion for clean code, system thinking, and engineering maturity',
    ],
  },
  skills: {
    frontend: {
      category: 'Frontend Development',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Redux', 'HTML5/CSS3'],
    },
    backend: {
      category: 'Backend & Database',
      skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Prisma', 'REST API', 'GraphQL'],
    },
    devops: {
      category: 'DevOps & Cloud',
      skills: ['Docker', 'AWS', 'CI/CD Pipelines', 'Git & GitHub', 'Linux', 'Vercel'],
    },
    concepts: {
      category: 'Architecture & Soft Skills',
      skills: ['System Design', 'Agile Methodology', 'Problem Solving', 'Clean Code', 'Performance Optimization'],
    },
  },
  projects: [
    {
      id: 1,
      title: 'Lost Credit Card Fraud Process System',
      description: 'A comprehensive system demonstrating real-world fraud handling workflow. Models the complete process of blocking compromised cards, managing complaints, and handling investigation flows with proper edge case management.',
      problem: 'Handling complex fraud scenarios with multiple decision paths, state management, and failure recovery',
      solution: 'Built a React-based workflow system with clear state transitions, error handling, and comprehensive edge case coverage',
      tech: ['React', 'JavaScript', 'State Management', 'System Logic'],
      github: 'https://github.com/siddiqdeveloper/fraud-process-system',
      live: '#',
      highlights: [
        'Multi-step fraud workflow with decision trees',
        'Card blocking and complaint management',
        'Investigation process flow',
        'Edge case handling for real-world scenarios',
      ],
    },
    {
      id: 2,
      title: 'HTTP & Web Communication Explorer',
      description: 'An interactive educational tool explaining HTTP vs HTTPS, browser-server communication, request/response cycles, and fundamental web concepts. Designed for clarity and practical understanding.',
      problem: 'Making complex web fundamentals accessible and understandable for developers',
      solution: 'Created an interactive explorer with visual demonstrations of HTTP concepts, request flows, and security principles',
      tech: ['React', 'JavaScript', 'HTTP/HTTPS Concepts', 'Educational UI'],
      github: 'https://github.com/siddiqdeveloper/http-explorer',
      live: '#',
      highlights: [
        'HTTP vs HTTPS comparison',
        'Request/Response visualization',
        'Headers and status codes explanation',
        'Interactive protocol demonstrations',
      ],
    },
    {
      id: 3,
      title: 'JavaScript Concepts Playground',
      description: 'A practical, interactive playground demonstrating core JavaScript concepts through reusable React components. Covers functions, events, string manipulation, and array methods (map, filter, reduce) with live examples.',
      problem: 'Learning and teaching JavaScript concepts in an engaging, interactive way',
      solution: 'Built a component-based playground with live code execution and clear explanations for each concept',
      tech: ['React', 'JavaScript', 'Component Architecture', 'ES6+ Methods'],
      github: 'https://github.com/siddiqdeveloper/js-playground',
      live: '#',
      highlights: [
        'Functions and Event Handling',
        'String Manipulation Methods',
        'Array Methods (map, filter, reduce)',
        'Live Code Execution',
        'Reusable Component System',
      ],
    },
    {
      id: 4,
      title: 'Movie Ticket Booking Logic System',
      description: 'An algorithmic breakdown of movie ticket booking workflow. Models complex business logic including seat selection, availability checking, payment processing, and confirmation flows.',
      problem: 'Understanding and implementing complex sequential and decision-based business logic',
      solution: 'Created a visual system that maps booking flow, decision trees, loops, and state transitions in a clear, maintainable way',
      tech: ['React', 'Algorithms', 'Business Logic', 'State Management'],
      github: 'https://github.com/siddiqdeveloper/movie-booking-system',
      live: '#',
      highlights: [
        'Theatre seat layout and availability',
        'Multi-step booking process',
        'Payment and confirmation flow',
        'Edge case handling (sold-out scenarios, payment failures)',
      ],
    },
  ],
  contact: {
    title: 'Get In Touch',
    description: 'Have a project idea or want to collaborate? Feel free to reach out!',
    social: [
      {
        name: 'GitHub',
        url: 'https://github.com/siddiqpathan601',
        icon: 'github',
      },
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/siddiq601/',
        icon: 'linkedin',
      },
      {
        name: 'Email',
        url: 'mailto:siddiqpathan601@gmail.com',
        icon: 'email',
      },
    ],
  },
};
