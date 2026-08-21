import React from 'react';
import { 
  Book, 
  BrainCircuit, 
  ShieldCheck, 
  Github, 
  ExternalLink,
  Sparkles, 
  Calendar, 
  ImageIcon, 
  Laptop, 
  CloudSun, 
  GraduationCap, 
  Eye 
} from 'lucide-react';

const projects = [
  {
    icon: <Sparkles className="w-10 h-10 text-yellow-400" />,
    title: "Zephyr - AI App Builder",
    description: "An AI-powered application builder that transforms natural language prompts into functional, styled web applications with real-time preview and instant code generation.",
    technologies: ["Next.js", "React", "Tailwind CSS", "AI / LLMs", "TypeScript"],
    githubLink: "https://github.com/KoushikAK/Zephyr-AI-App-Builder",
    demoLink: "https://zephyr-ai-app-builder.vercel.app/"
  },
  {
    icon: <Calendar className="w-10 h-10 text-indigo-400" />,
    title: "Spott - AI Event Organizer Platform",
    description: "An AI-powered event management platform enabling seamless event creation, real-time discovery, automated ticket registration, dynamic dashboards, and QR-based attendee check-ins.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Convex", "Clerk", "AI"],
    githubLink: "https://github.com/KoushikAK/AI-Powered-Event-Organizer-Platform",
    demoLink: "https://ai-powered-event-organizer-platform-tbq1-p6znh0mja.vercel.app/"
  },
  {
    icon: <ImageIcon className="w-10 h-10 text-blue-400" />,
    title: "Pixxel - AI-Powered Image Editor",
    description: "An intuitive, web-based image editor leveraging AI for advanced features like generative fill, background removal, and smart resizing. Built with a modern tech stack to provide a seamless and powerful user experience.",
    technologies: ["Next.js", "Tailwind CSS", "shadcn/ui", "Clerk", "Convex", "Fabric.js"],
    githubLink: "https://github.com/KoushikAK/pixxel",
    demoLink: "#"
  },
  {
    icon: <Laptop className="w-10 h-10 text-emerald-400" />,
    title: "Creatr - Content Creation Platform",
    description: "A digital creator platform designed to streamline content workflows, manage creator assets, and enhance digital publishing through modern full-stack web technologies.",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Node.js"],
    githubLink: "https://github.com/KoushikAK/Creatr",
    demoLink: "#"
  },
  {
    icon: <CloudSun className="w-10 h-10 text-orange-400" />,
    title: "Klimate - Weather Dashboard",
    description: "A dynamic and responsive weather dashboard that provides real-time weather information and forecasts. Features include city search, geolocation, and favorite cities.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Shadcn UI", "Recharts"],
    githubLink: "https://github.com/KoushikAK/klimate",
    demoLink: "#"
  },
  {
    icon: <GraduationCap className="w-10 h-10 text-pink-400" />,
    title: "Sensai - AI Career Assistant",
    description: "An AI-powered career assistant designed to help users navigate their professional journey. It provides tools for building optimized resumes, generating tailored cover letters, and preparing for interviews with mock quizzes.",
    technologies: ["Next.js", "Tailwind CSS", "shadcn/ui", "Clerk", "Prisma", "PostgreSQL", "Google Generative AI (Gemini)"],
    githubLink: "https://github.com/KoushikAK/sensai---ai-career-assistant",
    demoLink: "#"
  },
  {
    icon: <Book className="w-10 h-10 text-indigo-400" />,
    title: "Blockchain for Crime Evidence Management",
    description: "A decentralized application to ensure the integrity and chain of custody for crime evidence using Ethereum smart contracts and IPFS for tamper-proof storage and tracking.",
    technologies: ["Ethereum", "Solidity", "IPFS", "Flask", "Web3.py", "Truffle", "Ganache"],
    githubLink: "https://github.com/KoushikAK/Crime_evidence_management_using_BlockchainAndIPFS",
    demoLink: "#"
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-purple-400" />,
    title: "Mars - Secure User Management Web App",
    description: "Built a secure, full-stack web application for user registration, login, and profile management using a classic Java web stack, featuring SHA-256 password hashing and session management.",
    technologies: ["Java Servlets", "JSP", "MySQL", "HTML", "CSS", "JavaScript"],
    githubLink: "https://github.com/KoushikAK",
    demoLink: "#"
  },
  {
    icon: <BrainCircuit className="w-10 h-10 text-red-400" />,
    title: "Brain Tumor Detection using Deep Learning",
    description: "Engineered a web-based diagnostic tool using a CNN model to classify brain tumors from MRI scans. The platform features a React UI for image uploads and a Flask API for model inference.",
    technologies: ["Python", "TensorFlow", "Keras", "ReactJS", "Flask", "HTML/CSS"],
    githubLink: "https://github.com/KoushikAK/Brain-tumor-detection-using-CNN",
    demoLink: "#"
  },
  {
    icon: <Eye className="w-10 h-10 text-cyan-400" />,
    title: "Object Detection using AI",
    description: "An AI-based object detection application designed to identify and classify various objects within an image with high accuracy, utilizing advanced deep learning models for real-time detection.",
    technologies: ["Python", "OpenCV", "NumPy", "Deep Learning"],
    githubLink: "https://github.com/KoushikAK/object-detection-using-artificial-intelligence-main",
    demoLink: "#"
  }
];

const ProjectsPage = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen p-4 sm:p-8 md:p-12 pt-24 md:pt-28">
      <div className="max-w-6xl mx-auto">
        <section className="text-center mb-16 animate-fade-in-down">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent mb-6">
            My Projects
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            A selection of projects that showcase my skills in full-stack development, AI, and blockchain technology.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="bg-gray-800 rounded-lg border border-gray-700 p-8 shadow-lg hover:shadow-purple-500/20 hover:border-purple-500 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start mb-6">
                  <div className="bg-gray-900 p-3 rounded-full mr-6 shrink-0">
                    {project.icon}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white leading-snug">{project.title}</h2>
                    <div className="flex flex-wrap gap-4 mt-2">
                      {project.githubLink && (
                        <a 
                          href={project.githubLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition"
                        >
                          <Github className="w-4 h-4" />
                          GitHub
                        </a>
                      )}
                      {project.demoLink && project.demoLink !== "#" && (
                        <a 
                          href={project.demoLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed mb-6 text-sm">
                  {project.description}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold mb-3 text-indigo-300">Technologies Used:</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map(tech => (
                    <span key={tech} className="bg-gray-700/60 text-gray-200 text-xs font-medium px-3 py-1 rounded-full border border-gray-600/30">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
