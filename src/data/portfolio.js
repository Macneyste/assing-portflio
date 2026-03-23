import { FaGitAlt, FaNodeJs, FaReact, FaWhatsapp } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import {
  SiExpress,
  SiFigma,
  SiNextdotjs,
  SiOpenai,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import profileRobotImage from "../assets/profile-robot.svg";
import projectNeural from "../assets/project-neural.svg";
import projectNova from "../assets/project-nova.svg";
import projectOrbit from "../assets/project-orbit.svg";

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const heroContent = {
  name: "Macneyste",
  title: "Frontend Developer | AI Enthusiast",
  description:
    "Building beautiful, performant web experiences with modern technologies.",
  availability: "Open to freelance work, internships, and frontend roles.",
  location: "Based remotely and collaborating worldwide.",
  profileImage: profileRobotImage,
  profileFallbackImage: profileRobotImage,
  stats: [
    { value: "15+", label: "production-style UI builds" },
    { value: "6", label: "core technologies used daily" },
    { value: "100%", label: "focus on responsive design" },
  ],
  highlights: ["React", "Tailwind CSS", "AI-powered products", "Smooth UI motion"],
};

export const aboutContent = {
  intro:
    "I am a frontend developer who enjoys turning ideas into polished digital experiences. My work combines clean code, thoughtful interaction design, and strong attention to detail so every interface feels fast, intuitive, and modern.",
  passion:
    "I am especially interested in the space where frontend engineering meets AI. I enjoy exploring how intelligent tools can improve user workflows, simplify interfaces, and create products that feel more helpful and personal.",
  overview: ["React", "Next.js", "Tailwind CSS", "Node.js", "Git", "TypeScript"],
};

export const skillCategories = [
  {
    title: "Frontend",
    description: "Accessible, component-driven interfaces with performance in mind.",
    icon: FaReact,
    skills: [
      { name: "React", level: 95, icon: FaReact },
      { name: "Next.js", level: 88, icon: SiNextdotjs },
      { name: "Tailwind CSS", level: 94, icon: SiTailwindcss },
      { name: "TypeScript", level: 82, icon: SiTypescript },
    ],
  },
  {
    title: "Backend",
    description: "Practical backend support for APIs, integrations, and full-stack projects.",
    icon: FaNodeJs,
    skills: [
      { name: "Node.js", level: 80, icon: FaNodeJs },
      { name: "Express", level: 76, icon: SiExpress },
      { name: "Vercel", level: 78, icon: SiVercel },
      { name: "OpenAI APIs", level: 74, icon: SiOpenai },
    ],
  },
  {
    title: "Tools",
    description: "Workflow and delivery tools that keep projects organized and scalable.",
    icon: HiSparkles,
    skills: [
      { name: "Git", level: 86, icon: FaGitAlt },
      { name: "Figma", level: 84, icon: SiFigma },
      { name: "Responsive design", level: 92, icon: HiSparkles },
      { name: "UI animation", level: 79, icon: HiSparkles },
    ],
  },
];

export const projects = [
  {
    title: "Orbit UI",
    description:
      "A sleek analytics dashboard concept with reusable cards, smooth micro-interactions, and a design system approach built for scale.",
    image: projectOrbit,
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://example.com/orbit-ui",
    githubUrl: "https://github.com/macneyste/orbit-ui",
  },
  {
    title: "Neural Notes",
    description:
      "An AI-assisted note taking interface focused on clarity, fast search, and smart content organization for personal productivity.",
    image: projectNeural,
    stack: ["Next.js", "TypeScript", "OpenAI API"],
    liveUrl: "https://example.com/neural-notes",
    githubUrl: "https://github.com/macneyste/neural-notes",
  },
  {
    title: "Nova Commerce",
    description:
      "A modern storefront experience with conversion-focused layouts, product storytelling, and responsive shopping flows.",
    image: projectNova,
    stack: ["React", "Node.js", "Tailwind CSS"],
    liveUrl: "https://example.com/nova-commerce",
    githubUrl: "https://github.com/macneyste/nova-commerce",
  },
];

export const experienceItems = [
  {
    title: "Frontend Developer",
    company: "Tech Company",
    period: "2023 - Present",
    description:
      "Building responsive product interfaces, improving user experience, and collaborating with design and backend teams to ship modern web features.",
  },
  {
    title: "Intern Developer",
    company: "Startup",
    period: "2022 - 2023",
    description:
      "Supported feature development, fixed UI issues, and learned production workflows for component-based frontend applications.",
  },
  {
    title: "Computer Science Degree",
    company: "University",
    period: "2020 - 2024",
    description:
      "Studied software engineering fundamentals, algorithms, databases, and web technologies while building personal and academic projects.",
  },
];

export const socialLinks = [
  {
    label: "WhatsApp",
    href: "https://wa.me/252612292980",
    icon: FaWhatsapp,
  },
];

export const contactDetails = {
  email: "hello@macneyste.dev",
  blurb:
    "Have a project, an idea, or an opportunity? Send a message and I will get back to you as soon as possible.",
};
