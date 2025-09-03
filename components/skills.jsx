"use client";

import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiMongodb, SiMysql, SiPostgresql, SiDocker, SiTypescript } from "react-icons/si";

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
      { name: "React", icon: <FaReact className="text-cyan-400" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
      { name: "TailwindCSS", icon: <SiTailwindcss className="text-sky-400" /> },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
      { name: "Express.js", icon: <SiNextdotjs className="text-gray-200" /> },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-500" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-sky-700" /> },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
      { name: "Docker", icon: <SiDocker className="text-blue-400" /> },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section className="w-full py-20 px-5 bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Skills & Technologies
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          A snapshot of the tools, frameworks, and technologies I work with to
          build modern and scalable applications.
        </p>
      </motion.div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 max-w-6xl mx-auto">
        {skills.map((skillCategory, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-xl hover:shadow-cyan-500/30 transition duration-300"
          >
            <h3 className="text-2xl font-semibold text-cyan-400 mb-6">
              {skillCategory.category}
            </h3>
            <div className="grid grid-cols-2 gap-5">
              {skillCategory.items.map((skill, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex flex-col items-center space-y-2"
                >
                  <div className="text-4xl drop-shadow-md">{skill.icon}</div>
                  <p className="text-sm font-medium">{skill.name}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
