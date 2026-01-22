import {
   mobile,
   backend,
   creator,
   web,
   javascript,
   typescript,
   html,
   css,
   reactjs,
   redux,
   tailwind,
   nodejs,
   mongodb,
   git,
   figma,
   docker,
   meta,
   starbucks,
   tesla,
   shopify,
   carrent,
   jobit,
   tripguide,
   threejs,
   python
} from "../assets";

export const navLinks = [
   {
      id: "about",
      title: "About",
   },
   {
      id: "work",
      title: "Work",
   },
   {
      id: "contact",
      title: "Contact",
   },
];

const services = [
   {
      title: "Web Developer",
      icon: web,
   },
   {
      title: "JavaScript Developer",
      icon: mobile,
   },
   {
      title: "Backend Developer",
      icon: backend,
   },
   {
      title: "Web Designer",
      icon: creator,
   },
];

const technologies = [
   {
      name: "HTML 5",
      icon: html,
   },
   {
      name: "CSS 3",
      icon: css,
   },
   {
      name: "JavaScript",
      icon: javascript,
   },
   {
      name: "TypeScript",
      icon: typescript,
   },
   {
      name: "React JS",
      icon: reactjs,
   },
   // {
   //    name: "Redux Toolkit",
   //    icon: redux,
   // },
   {
      name: "Tailwind CSS",
      icon: tailwind,
   },
   {
      name: "Node JS",
      icon: nodejs,
   },
   {
      name: "MongoDB",
      icon: mongodb,
   },
   {
      name: "Three JS",
      icon: threejs,
   },
   {
      name: "git",
      icon: git,
   },
   {
      name: "figma",
      icon: figma,
   },
   {
      name: 'python',
      icon: python
   }
];

const experiences = [
   {
      title: "Frontend Developer",
      company_name: "Personal Projects",
      icon: html,
      iconBg: "#F16529",
      date: "2022 - Present",
      points: [
         "Built responsive websites using HTML5, CSS3, and modern JavaScript.",
         "Implemented designs with Bootstrap and TailwindCSS for rapid UI development.",
         "Enhanced styling and component reuse with SASS preprocessor.",
         "Created templates and dynamic layouts using Pug.js.",
         "Ensured cross-browser compatibility and responsive design for multiple devices."
      ],
   },
   {
      title: "Frontend Developer (Self-Taught)",
      company_name: "Personal Projects",
      icon: reactjs,
      iconBg: "#1d1836",
      date: "2023 - Present",
      points: [
         "Building responsive web applications using React.js, Vite, and modern JavaScript.",
         "Creating reusable components and managing application state efficiently using valtio.",
         "Implementing animations and transitions using Framer Motion.",
         "Working with modern tooling including Git, npm, and REST APIs.",
      ],
   },
   {
      title: "Frontend Developer (Self-Taught)",
      company_name: "Personal Projects",
      icon: tailwind,
      iconBg: "#1d1836",
      date: "2025 - Present",
      points: [
         "Building responsive web applications using React.js, Vite, modern JavaScript and tailwindcss.",
         "Creating reusable components and managing application state efficiently using valtio.",
         "Implementing animations and transitions using Framer Motion.",
         "Working with modern tooling including Git, npm, and REST APIs.",
      ],
   },
   {
      title: "Full-Stack Developer (Self-Learning)",
      company_name: "Personal Projects",
      icon: python,
      iconBg: "#306998",
      date: "2023 - Present",
      points: [
         "Built backend APIs and web applications using Python and Flask.",
         "Connected Flask applications to databases and handled server-side logic.",
         "Integrated frontend with backend templates and RESTful endpoints.",
         "Applied authentication, routing, and CRUD operations in projects.",
         "Experimented with deploying small-scale full-stack apps locally and on cloud platforms."
      ],
   },
   {
      title: "3D Web Developer",
      company_name: "Personal Experiments",
      icon: threejs,
      iconBg: "#0f172a",
      date: "2024 - Present",
      points: [
         "Developing interactive 3D experiences using Three.js and React Three Fiber.",
         "Optimizing 3D models and textures for better performance on the web.",
         "Implementing camera controls, lighting, and animations in 3D scenes.",
         "Integrating 3D components into responsive React applications.",
      ],
   },
   {
      title: "Full-Stack Learning Path",
      company_name: "Self-Learning",
      icon: nodejs,
      iconBg: "#0b3d2e",
      date: "2024 - Present",
      points: [
         "Learning backend development using Node.js and Express.",
         "Working with MongoDB and RESTful APIs.",
         "Understanding authentication, authorization, and basic security practices.",
         "Building full-stack demo projects to apply real-world concepts.",
      ],
   },
];


const testimonials = [
   {
      testimonial:
         "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
      name: "Sara Lee",
      designation: "CFO",
      company: "Acme Co",
      image: "https://randomuser.me/api/portraits/women/4.jpg",
   },
   {
      testimonial:
         "I've never met a web developer who truly cares about their clients' success like Rick does.",
      name: "Chris Brown",
      designation: "COO",
      company: "DEF Corp",
      image: "https://randomuser.me/api/portraits/men/5.jpg",
   },
   {
      testimonial:
         "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
      name: "Lisa Wang",
      designation: "CTO",
      company: "456 Enterprises",
      image: "https://randomuser.me/api/portraits/women/6.jpg",
   },
];

const projects = [
   {
      name: "Car Rent",
      description:
         "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
      tags: [
         {
            name: "react",
            color: "blue-text-gradient",
         },
         {
            name: "mongodb",
            color: "green-text-gradient",
         },
         {
            name: "tailwind",
            color: "pink-text-gradient",
         },
      ],
      image: carrent,
      source_code_link: "https://github.com/",
   },
   {
      name: "Job IT",
      description:
         "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
      tags: [
         {
            name: "react",
            color: "blue-text-gradient",
         },
         {
            name: "restapi",
            color: "green-text-gradient",
         },
         {
            name: "scss",
            color: "pink-text-gradient",
         },
      ],
      image: jobit,
      source_code_link: "https://github.com/",
   },
   {
      name: "Trip Guide",
      description:
         "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
      tags: [
         {
            name: "nextjs",
            color: "blue-text-gradient",
         },
         {
            name: "supabase",
            color: "green-text-gradient",
         },
         {
            name: "css",
            color: "pink-text-gradient",
         },
      ],
      image: tripguide,
      source_code_link: "https://github.com/",
   },
];

export { services, technologies, experiences, testimonials, projects };