import {
  novalearn,
  ponggame,
  portfolio,
  backend,
  creator,
  coursera,
  hr,
  cp,
  fcc,
  mobile,
  web,
  ideas,
  concepts,
  designs,
  code,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "achievement",
    title: "Achievement",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Software Developer using AI",
    icon: web,
  },
  {
    title: "machine learning",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Full Stack Developer",
    icon: creator,
  },
];

const achievements = [
  {
    title: ["Sungrale Sunglare Technologies"],
    company_name: "Sungrale Sunglare Technologies",
    icon: fcc,
    iconBg: "#383E56",
    date: "Jun 2023",
    points: ["Data Visualisation" , "Tableau" , "Machine Learning"],
    credential: [
      // "https://freecodecamp.org/certification/Jayant-1/responsive-web-design",
      // "https://freecodecamp.org/certification/Jayant-1/responsive-web-design",
    ],
  },
  {
    title: ["HBIC Solutions"],
    company_name: "HBIC Solutions",
    icon: hr,
    iconBg: "#E6DEDD",
    date: "Aug 2023 to Dec 2024",
    points: [
      "Full stack ",
      // "SQL ",
      "Skilled in Flutter, Dart, React.js, and React Native, with expertise in app development for App Store, Play Store, and Web, back-end and front-end integration, server deployment, Firebase tools, SQL databases, and complete end-to-end server setup and AI -realted works ",
      // "Go (Basic) Certificate",
    ],
    credential: [
      // "https://www.hackerrank.com/certificates/b011ba865ccf",
      // "https://www.hackerrank.com/certificates/633d92ea00fe",
      // "https://www.hackerrank.com/certificates/c9bfa3c0b9e7",
      // "https://www.hackerrank.com/certificates/b5ee5bc85229",
    ],
  },
  {
    title: ["Spectraforce"],
    company_name: "Spectraforce",
    icon: cp,
    iconBg: "#383E56",
    date: "Apr 2025",
    points: ["At Spectraforce, I work as a Full-Stack Developer, skilled in Flutter, Dart, React.js, and React Native, with expertise in developing applications for App Store, Play Store, and Web. I handle back-end and front-end integration, server deployment, Firebase tools, SQL databases, complete end-to-end server setup, and AI-related solutions to deliver robust and scalable products."],
    credential: [
      // "https://www.credly.com/badges/c59ff7d1-7af2-4dcb-8c57-d2bd6a6d1f44/linked_in_profile",
      // "https://www.credly.com/badges/61128af2-38bc-4299-b862-157ba2ca2edb/linked_in_profile",
    ],
  },
  {
    title: ["Freelancing Experience & Projects Delivered"],
    company_name: "Freelancing Experience & Projects Delivered",
    icon: coursera,
    iconBg: "#0056d2",
    date: "Jun 2021 to Jul 2025",
    points: ["Temple-related Apps – Developed apps for religious/temple activities including bookings, event management, and user engagement.",
      "Urban & Booking Apps – Built platforms for service booking, ticketing, and appointments with smooth payment integrations",
      "Abroad/Travel Related Apps – Created solutions for travel management, abroad services, and international booking systems.",
      "Traffic-related Apps – Designed apps for traffic updates, vehicle management, and urban mobility solutions.",
      "Job-related Platforms – Delivered job listing and recruitment apps with advanced search, filtering, and real-time updates.",
      "AI-powered Applications – Integrated machine learning models, AI agents, translation systems, and automation features into mobile and web apps.",
      "Multi-platform Deployment – Successfully published apps on App Store, Play Store, and Web, ensuring quality, compliance, and scalability."

    ],
    // credential: ["https://coursera.org/verify/professional-cert/8R7RY7URFI6O"],
  },
];

const testimonials = [
  {
    testimonial:
      "I never imagined a website could capture the essence of our product so perfectly, but Jayaram exceeded all expectations.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "Jayaram’s work is exceptional! The website perfectly reflects our product’s quality and attention to detailJayaram developed an AI-powered solution for our app that exceeded our expectations.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "We needed a mobile app that was both functional and visually appealing. Jayaram delivered a polished app for both Android and iOS, with smooth performance and an intuitive user experience.",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "MFC (My Friend.Co) Mobile App",
    description:
      "A mobile application designed to complement the web platform, providing users with on-the-go access to consultancy services for studying or working abroad. 🚀",
    tags: [
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "Django",
        color: "green-text-gradient",
      },
      {
        name: "Firebase",
        color: "pink-text-gradient",
      },
      {
        name: "Figma",
        color: "violet-text-gradient",
      },
      {
        name: "SQL",
        color: "orange-text-gradient",
      },
    ],
    image: novalearn,
    // source_code_link: "https://nova-learn-jayant.vercel.app/",
  },
  {
    name: "Eureka",
    description:
      "Eureka is a cutting-edge car parking management app designed to streamline the process of finding and reserving parking spaces. Leveraging Flutter for a sleek and responsive mobile interface, Django for a robust and scalable back-end.🕹️🔥",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "Django",
        color: "green-text-gradient",
      },
      {
        name: "SQL",
        color: "pink-text-gradient",
      },
    ],
    image: ponggame,
    source_code_link: "https://github.com/Jayant-1/Multiplayer_Pong_Game",
  },
  {
    name: "AVA flutter app",
    description:
      "AVA is an AI-powered mobile application designed to provide personalized career guidance and job recommendations. Built using Flutter for the frontend and Django with SQL for the backend, AVA leverages artificial intelligence to analyze user profiles, skills.💻",
    tags: [
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "Fast API",
        color: "green-text-gradient",
      },
      {
        name: "Fire base",
        color: "pink-text-gradient",
      },
      
    ],
    image: portfolio,
    source_code_link: "https://jayantpotdar.vercel.app/",
  },
];

const words = [
  { text: "Ideas", imgPath: ideas, font: "Arial, sans-serif" },
  {
    text: "Concepts",
    imgPath: concepts,
    font: "'Courier New', Courier, monospace",
  },
  {
    text: "Designs",
    imgPath: designs,
    font: "'Times New Roman', Times, serif",
  },
  { text: "Code", imgPath: code, font: "'Fira Mono', monospace" },
  {
    text: "Ideas",
    imgPath: ideas,
    font: "'Comic Sans MS', cursive, sans-serif",
  },
  { text: "Concepts", imgPath: concepts, font: "'Roboto', sans-serif" },
  { text: "Designs", imgPath: designs, font: "'Georgia', serif" },
  { text: "Code", imgPath: code, font: "'Source Code Pro', monospace" },
];

export { achievements, projects, services, testimonials, words };
