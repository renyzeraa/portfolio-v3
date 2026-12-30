import { EMAIL } from '../seo/site';
import type { Content } from './pt';

export const en: Content = {
    seo: {
        title: 'Senior Fullstack Developer | Renan Leandro da Silva',
        description:
            'Senior fullstack developer in Brazil, working remotely with companies worldwide. Web applications with React, TypeScript, C# and .NET.',
        jobTitle: 'Senior Fullstack Developer',
        imageAlt: 'Renan Leandro da Silva, senior fullstack developer',
    },
    a11y: {
        openMenu: 'Open menu',
        menuTitle: 'Menu',
        menuDescription: 'Navigation between page sections',
        mainNav: 'Main navigation',
        switchLanguage: 'Ver esta página em português',
    },
    nav: {
        about: 'About',
        services: 'Services',
        experience: 'Experience',
        projects: 'Projects',
        education: 'Education',
        contact: 'Contact',
    },
    hero: {
        title: 'Senior Fullstack Developer',
        subtitle: 'From the interface users touch to the .NET/C# architecture behind the experience, with AI-first engineering.',
        primary: 'Learn More',
        secondary: 'Contact Me',
    },
    about: {
        title: 'About Me',
        paragraphs: [
            "I'm a fullstack developer who cares about the result end to end: from the interface users touch to the .NET/C# architecture that supports the experience. I have over 4 years of experience building everything from public sector platforms to e-commerces and critical dashboards with more than 500 thousand daily accesses.",
            'I currently work at DB1 Itênex, with AI-first engineering, RAG pipelines, MCP and spec-driven development in my daily work.',
            'Quality is not optional: Zero Issues on SonarQube, test coverage above 80% and clean architecture. Open to challenging fullstack projects, especially where AI and product engineering meet.',
        ],
        location: 'Brazil · Remote worldwide',
    },
    services: {
        title: 'Services',
        intro: 'Working remotely with companies in Brazil and abroad.',
        items: [
            {
                name: 'Websites and landing pages',
                description: 'Responsive company websites and conversion pages that load fast and are built to be found on Google.',
            },
            {
                name: 'Web application development',
                description:
                    'Custom systems, dashboards and interfaces with React, Next.js and TypeScript, integrated with C#/.NET or Node.js APIs.',
            },
            {
                name: 'Performance and technical SEO',
                description: 'Core Web Vitals, loading time and code structure improvements for websites and online stores already live.',
            },
        ],
    },
    experience: {
        title: 'Work Experience',
        companies: [
            {
                roles: [
                    {
                        title: 'Senior Fullstack Developer',
                        company: 'DB1 Itênex',
                        period: 'November 2026 - Present',
                        items: [
                            'Architect and evolve C#/.NET microservices with asynchronous communication through Service Bus',
                            'Improve performance with background services, fire-and-forget processing and parallelism',
                            'Secure APIs with JWT authentication middlewares and role-based access control (RBAC)',
                            'AI-first engineering in daily work, with RAG pipelines, MCP and spec-driven development',
                        ],
                    },
                    {
                        title: 'Mid Fullstack Developer',
                        company: 'DB1 Itênex',
                        period: 'June 2026 - November 2026',
                        items: [
                            'Built and maintained features end to end, with React, Next.js and TypeScript on the frontend and C#/.NET on the backend',
                            'Created and integrated REST APIs, tested and validated with Postman',
                            'Implemented scheduled jobs with Quartz to automate backend routines',
                            'Worked with Docker environments and managed code and deliveries in Azure DevOps',
                        ],
                    },
                    {
                        title: 'Mid Frontend Developer',
                        company: 'DB1 Itênex',
                        period: 'November 2025 - June 2026',
                        items: [
                            'Architected and implemented critical React dashboards with more than 500 thousand daily accesses',
                            'Mentored junior developers and conducted code reviews',
                        ],
                    },
                ],
                tags: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'C#', '.NET', 'Docker', 'Microservices', 'Service Bus', 'Quartz', 'Azure DevOps', 'Postman', 'RAG', 'MCP'],
            },
            {
                roles: [
                    {
                        title: 'Mid Frontend Developer',
                        company: 'Magazord Digital Commerce',
                        period: 'August 2025 - November 2025',
                        items: [
                            'Reduced JavaScript bundles by over 50%, cutting CDN costs and speeding up pages',
                            'Brought Web Vitals to the green zone across all company e-commerce websites, improving SEO and user experience',
                            'Developed Zordon, an AI-powered chat for registering top-selling products',
                        ],
                    },
                    {
                        title: 'Jr Frontend Developer',
                        company: 'Magazord Digital Commerce',
                        period: 'May 2024 - August 2025',
                        items: [
                            'Migrated legacy Ext screens to React, Next.js and TypeScript, with 30% faster rendering',
                            'Architected micro frontends, giving product teams autonomy and speeding up deliveries',
                            'Introduced automated testing with Jest and Vitest, preventing production errors',
                            'Optimized performance and usability with a focus on e-commerce conversion',
                        ],
                    },
                ],
                tags: ['TypeScript', 'React', 'Next.js', 'Micro Frontends', 'Git', 'Tailwind CSS', 'SASS', 'AWS'],
            },
            {
                roles: [
                    {
                        title: 'Jr Developer',
                        company: 'IPM Sistemas',
                        period: 'February 2023 - May 2024',
                        items: [
                            'Developed new modules for Atende.net, a management system for the public sector',
                            'Improved performance of critical modules, significantly reducing loading time',
                            'Led accessibility initiatives (WAI-ARIA) and built responsive interfaces for desktop, tablet and mobile',
                            'Refactored legacy code with Clean Code principles, increasing stability and reducing technical debt',
                        ],
                    },
                    {
                        title: 'Trainee Developer',
                        company: 'IPM Sistemas',
                        period: 'August 2022 - February 2023',
                        items: [
                            'Developed end-to-end full stack solutions with PHP on the backend and JavaScript on the frontend',
                            'Built dynamic interfaces integrated with REST APIs and styled with SASS',
                            'Applied object-oriented and SOLID principles to frontend and backend integration',
                        ],
                    },
                ],
                tags: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'SASS', 'PHP', 'PostgreSQL'],
            },
        ],
    },
    projects: {
        title: 'Projects',
        code: 'Code',
        demo: 'Demo',
        items: [
            {
                name: 'Ignite Timer',
                summary: 'Timer app for task management',
                description: 'A timer application for managing time in a specific project under development.',
                tags: ['React', 'TypeScript', 'Tailwind', 'Zustand', 'Shadcn-ui'],
                code: 'https://github.com/renyzeraa/ignite-timer',
                demo: 'https://ignite-timer-blond-two.vercel.app/',
            },
            {
                name: 'Work Time Calculator',
                summary: 'An app that calculates the exact time you can leave work.',
                description:
                    "A fun and simple app to calculate when you can leave work! 🎉 If you complete your full shift, you'll get a confetti animation to celebrate. Perfect for adding some excitement to your workday!",
                tags: ['React', 'TypeScript', 'Tailwind', 'Zustand', 'Shadcn-ui'],
                code: 'https://github.com/renyzeraa/work-time-calculator',
                demo: 'https://work-time-calculator-seven.vercel.app/',
            },
            {
                name: 'Move It',
                summary: 'Game app.',
                description:
                    'This app combines the Pomodoro Technique with physical exercise for those who spend a lot of time in front of the computer.',
                tags: ['TypeScript', 'Next.js', 'Tailwind', 'Zustand', 'Shadcn-ui'],
                code: 'https://github.com/renyzeraa/move-it',
                demo: 'https://app-move-it-kohl.vercel.app/',
            },
        ],
    },
    education: {
        title: 'Education & Certificates',
        degreeHeading: 'Education',
        certificatesHeading: 'Certificates',
        degree: {
            name: 'Systems Analysis and Development',
            school: 'Estácio',
            period: 'March 2025 - September 2027',
            description:
                'This degree program focuses on the development, analysis, and management of computer systems and software. It covers key areas such as programming, algorithms, system architecture, databases, web development, and software engineering, with an emphasis on solving real-world technological problems.',
        },
        certificates: [
            'AI Capabilities and Limitations',
            'Clovis CLI: AI First Software Development',
            'Generative AI - TDC 2025 Florianópolis',
            'Deep Dive into Next.js',
            'Integrating Frontend and Backend',
            'Explorer FullStack - Rocketseat (2022)',
        ],
        languagesHeading: 'Languages',
        languages: ['English (intermediate)', 'Spanish (elementary)'],
    },
    faq: {
        title: 'Frequently Asked Questions',
        items: [
            {
                question: 'Do you work with companies from other cities and countries?',
                answer: 'Yes. I work remotely with companies from anywhere, with online meetings and project follow-up.',
            },
            {
                question: 'How much does a website cost?',
                answer: `It depends on the number of pages, integrations and deadline. Email ${EMAIL} with what you need to get a quote.`,
            },
            {
                question: 'Which technologies do you work with?',
                answer: 'Mainly TypeScript, React and Next.js on the frontend and C#/.NET on the backend. I also have experience with Node.js and PHP.',
            },
            {
                question: 'Are you open to job opportunities?',
                answer: 'Yes, to challenging fullstack projects, especially where AI and product engineering meet. Email or LinkedIn is the best way to reach me.',
            },
        ],
    },
    footer: {
        title: "Let's Work Together",
        text: "I'm always open to discussing new opportunities and interesting projects.",
        email: 'Email Me',
        rights: 'All rights reserved.',
    },
};
