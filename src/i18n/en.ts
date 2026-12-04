import type { Dictionary } from './types'

export const en: Dictionary = {
  meta: {
    title: 'Fábio Cypriano — Full-Stack Developer | React · TypeScript',
    description:
      'Full-Stack Developer with nearly 4 years of experience in React and TypeScript, building web interfaces and AI-powered chatbots. Florianópolis, Brazil · open to remote work.',
    ogLocale: 'en_US',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    switchToDark: 'Switch to dark mode',
    switchToLight: 'Switch to light mode',
    opensInNewTab: '(opens in a new tab)',
  },
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    education: 'Education',
    contact: 'Contact',
  },
  hero: {
    greeting: 'Hi, I’m',
    title: 'Full-Stack Developer | React · TypeScript',
    pitch:
      'I build web interfaces and AI-powered chatbots, from the React front end to the Node.js back end.',
    location: 'Florianópolis, SC, Brazil · Open to remote work',
    downloadResume: 'Download resume',
    contact: 'Contact',
    photoAlt: 'Portrait of Fábio Cypriano',
  },
  about: {
    heading: 'About',
    paragraphs: [
      'Developer with nearly 4 years of experience in React and TypeScript, building web interfaces and AI-powered chatbots. I work across the stack with Node.js, NestJS, PostgreSQL and MongoDB, including real-time communication with Socket.io.',
      'Before tech, I spent over 10 years in industry as a toolmaker and machining shop supervisor. That background shaped my attention to precision, delivery discipline and team leadership.',
    ],
  },
  experience: {
    heading: 'Experience',
    items: [
      {
        role: 'Full-Stack Developer',
        company: 'Selbetti Tecnologia',
        period: 'Oct 2026 – Present',
        location: 'Remote',
        bullets: [
          'Continued development of the Botdesigner chatbot and customer service products after its acquisition by Selbetti',
          'End-to-end development of features for the customer service platform: NestJS API and React/TypeScript front end',
          'Built dashboards showing conversations by topic and outcome, and how they are distributed across teams',
          'Integrated official WhatsApp Business API providers (360dialog and Gupshup) and other customer service automations',
        ],
      },
      {
        role: 'Front-end Developer',
        company: 'Botdesigner',
        period: 'Jan 2023 – Sep 2026',
        location: 'Florianópolis (hybrid)',
        bullets: [
          'Developed web applications and websites with React and TypeScript, focused on interactive interfaces',
          'Built interfaces for an AI-powered chatbot and customer service platform',
          'Implemented real-time communication with Socket.io and integrations with REST APIs, PostgreSQL and MongoDB',
          'Built the chatbot message editor, where clients write formatted messages automatically personalized with each contact’s data (React + Draft.js)',
          'Contributed to a feature that automatically re-engages stalled WhatsApp conversations to bring back customers who dropped off',
        ],
      },
      {
        role: 'Freelance Web Developer',
        company: 'Own company',
        period: '2021 – Present',
        bullets: ['Websites and landing pages for small businesses and independent professionals'],
      },
      {
        role: 'Software Engineering Intern',
        company: 'Católica de Santa Catarina',
        period: 'Aug 2021 – Mar 2022',
        location: 'Jaraguá do Sul',
        bullets: ['Development with microservices architecture and C++'],
      },
    ],
  },
  projects: {
    heading: 'Projects',
    intro: 'A few things I have built.',
    live: 'Live site',
    code: 'GitHub',
    screenshotAlt: (title) => `Screenshot of ${title}`,
  },
  skills: {
    heading: 'Skills',
    groups: [
      { name: 'Front end', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
      {
        name: 'Back end',
        items: ['Node.js', 'NestJS', 'Socket.io', 'REST APIs', 'Microservices'],
      },
      { name: 'Databases', items: ['PostgreSQL', 'MongoDB'] },
      {
        name: 'AI & automation',
        items: ['Chatbots', 'AI integration', 'WhatsApp Business API'],
      },
      { name: 'Monitoring & data', items: ['Sentry', 'Microsoft Clarity', 'Metabase'] },
      { name: 'Tools', items: ['Git', 'GitHub', 'GitLab', 'Linux', 'Vercel'] },
    ],
  },
  education: {
    heading: 'Education & Certifications',
    educationLabel: 'Education',
    degree: {
      title: 'Associate Degree in Systems Analysis and Development',
      school: 'Católica de Santa Catarina',
      detail: 'Completed Jul 2025',
    },
    certificationsLabel: 'Certifications',
    certifications: [
      'NLW Unite — React.js (Rocketseat)',
      'NLW Pocket — JavaScript Full-stack (Rocketseat)',
      'AI for Developers',
    ],
    languagesLabel: 'Languages',
    languages: ['Portuguese — native', 'English — intermediate'],
  },
  contact: {
    heading: 'Contact',
    intro: 'Have a project or a role in mind? Send me a message — I usually reply within a day.',
    email: 'Email',
    form: {
      heading: 'Send a message',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      messageHint: 'At least 10 characters.',
      send: 'Send message',
      sending: 'Sending…',
      success: 'Thanks! Your message was sent. I will get back to you soon.',
      invalid:
        'Please check the fields: name, a valid email and a message of at least 10 characters.',
      error: 'Something went wrong and the message was not sent. Please email me directly instead.',
    },
  },
  footer: {
    builtWith: 'Built with React 19',
  },
}
