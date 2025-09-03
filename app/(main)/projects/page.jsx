import React from 'react';
import { Book, BrainCircuit, ShieldCheck, Github } from 'lucide-react';

const projects = [
  {
    icon: <Book className="w-10 h-10 text-indigo-400" />,
    title: "Blockchain for Crime Evidence Management",
    description: "This project pioneers a decentralized application to revolutionize crime evidence management, tackling critical chain of custody challenges. By leveraging Ethereum smart contracts written in Solidity, it establishes an immutable, tamper-proof ledger for all evidence transactions. This ensures absolute data integrity from the moment of collection to its presentation in the courtroom. The system's resilience is further enhanced by integrating the InterPlanetary File System (IPFS) for decentralized storage, mitigating risks associated with central server failures.",
    technologies: ["Ethereum", "Solidity", "IPFS", "Flask", "Web3.py", "Truffle", "Ganache"],
    githubLink: "https://github.com/KoushikAK"
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-purple-400" />,
    title: "Mars - Secure User Management Web App",
    description: "A comprehensive, full-stack web application built on a classic Java stack, focused on robust security and user management. The system features secure user registration, authentication with SHA-256 password hashing, and persistent session management. An advanced authentication filter protects user profile pages, ensuring that sensitive data remains confidential and accessible only to authorized users. The entire database schema was designed and managed in MySQL, with all data operations handled through a dedicated JDBC layer.",
    technologies: ["Java Servlets", "JSP", "MySQL", "JDBC", "HTML", "CSS", "JavaScript"],
    githubLink: "https://github.com/KoushikAK"
  },
  {
    icon: <BrainCircuit className="w-10 h-10 text-indigo-400" />,
    title: "Brain Tumor Detection via Deep Learning",
    description: "This web-based diagnostic tool utilizes a powerful Convolutional Neural Network (CNN) to accurately classify and detect brain tumors from MRI and CT scans. The application features a highly responsive and intuitive user interface built with ReactJS, enabling medical professionals to upload medical images and receive near-instantaneous predictions. A scalable Flask-based RESTful API serves the deep learning model, efficiently managing image processing and diagnostic requests.",
    technologies: ["Python", "TensorFlow", "Keras", "ReactJS", "Flask", "HTML/CSS"],
    githubLink: "https://github.com/KoushikAK"
  }
];

const ProjectsPage = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen p-4 sm:p-8 md:p-12">
      <div className="max-w-6xl mx-auto">
        <section className="text-center mb-16 animate-fade-in-down">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent mb-6">
            My Projects
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            A selection of projects that showcase my skills in full-stack development, AI, and blockchain technology.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-10">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="bg-gray-800 rounded-lg border border-gray-700 p-8 shadow-lg hover:shadow-purple-500/20 hover:border-purple-500 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-start mb-4">
                <div className="bg-gray-900 p-3 rounded-full mr-6">
                  {project.icon}
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white">{project.title}</h2>
                   {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-400 hover:underline flex items-center mt-1">
                      <Github className="w-4 h-4 mr-2" />
                      View on GitHub
                    </a>
                  )}
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                {project.description}
              </p>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-indigo-300">Technologies Used:</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map(tech => (
                    <span key={tech} className="bg-gray-700 text-gray-200 text-sm font-medium px-3 py-1 rounded-full">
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
