"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";


const experiences = [
  {
    title: "Senior Frontend Developer",
    company: "Tech Innovators Inc.",
    logo: "https://via.placeholder.com/50",
    duration: "Jan 2023 - Present",
    achievements: [
      "Led a team of 5 developers to deliver a React-based platform.",
      "Optimized performance, improving load time by 40%.",
      "Implemented component library with Storybook for consistency."
    ],
    skills: [
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "TailwindCSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" },
      { name: "Storybook", logo: "https://cdn.worldvectorlogo.com/logos/storybook-1.svg" },
      { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" }
    ]
  },
  {
    title: "Frontend Developer",
    company: "Creative Solutions Ltd.",
    logo: "https://via.placeholder.com/50",
    duration: "Mar 2021 - Dec 2022",
    achievements: [
      "Developed responsive UI components in React & TailwindCSS.",
      "Collaborated with designers to implement a modern UX.",
      "Enhanced accessibility across all web applications."
    ],
    skills: [
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "TailwindCSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" },
      { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      { name: "Accessibility", logo: "https://cdn-icons-png.flaticon.com/512/1828/1828778.png" }
    ]
  },
  {
    title: "Junior Web Developer",
    company: "Startup Hub",
    logo: "https://via.placeholder.com/50",
    duration: "Jun 2019 - Feb 2021",
    achievements: [
      "Built landing pages and internal dashboards with React.",
      "Implemented API integrations with Node.js backend.",
      "Maintained code quality using ESLint and Prettier."
    ],
    skills: [
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "REST APIs", logo: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" },
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" }
    ]
  }
];

export default function SciFiExperience() {
  const timelineRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeDot, setActiveDot] = useState(-1);


  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;
      const timelineTop = timelineRef.current.getBoundingClientRect().top;
      const timelineHeight = timelineRef.current.offsetHeight;
      const windowHeight = window.innerHeight;

      let progress = (windowHeight - timelineTop) / timelineHeight;
      progress = Math.min(Math.max(progress, 0), 1);
      setScrollProgress(progress);

      // Activate dot based on progress
      const newActive = Math.floor(progress * experiences.length);
      if (newActive !== activeDot && newActive < experiences.length) {
        setActiveDot(newActive);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeDot]);

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center gradient-title">
          Professional Experience
        </h2>

        <div ref={timelineRef} className="relative ml-12">
          {/* Base Timeline */}
          <div className="absolute left-4 top-0 w-1 h-full bg-gray-300 dark:bg-gray-700 rounded"></div>

          {/* Glowing Tracing Beam */}
          <div
            className="absolute left-4 top-0 w-1 rounded shadow-2xl"
            style={{
              height: `${scrollProgress * 100}%`,
              background: "linear-gradient(to bottom, #6366f1, #a78bfa)",
              boxShadow: "0 0 20px 10px rgba(99,102,241,0.7), 0 0 40px 15px rgba(167,139,250,0.5)"
            }}
          />

          {/* Twinkling particles */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white rounded-full"
              style={{
                width: Math.random() * 3 + 2,
                height: Math.random() * 3 + 2,
                left: 4 + Math.random() * 6 - 3,
                top: scrollProgress * timelineRef.current?.offsetHeight * Math.random() || 0,
                opacity: Math.random() * 0.8 + 0.2,
                boxShadow: "0 0 8px rgba(255,255,255,0.7)"
              }}
              animate={{ y: [0, 2, 0] }}
              transition={{ repeat: Infinity, duration: Math.random() * 1 + 0.5 }}
            />
          ))}

          {experiences.map((exp, index) => {
            const ref = useRef(null);
            const inView = scrollProgress * experiences.length >= index;

            return (
              <div key={index} className="mb-16 relative">
                {/* Dot with glow + active shimmer */}
                <motion.span
                  className="absolute -left-8 top-0 w-6 h-6 rounded-full bg-indigo-500 ring-4 ring-gray-50 dark:ring-gray-900 shadow-lg"
                  animate={{
                    scale: inView ? 1.6 : 1,
                    boxShadow: inView
                      ? "0 0 30px 12px rgba(99,102,241,0.9)"
                      : "0 0 0px 0px rgba(0,0,0,0)"
                  }}
                  transition={{ duration: 0.5 }}
                ></motion.span>

                {/* Connector line */}
                <motion.div
                  className="absolute left-4 top-3 w-6 h-0.5 bg-indigo-400 rounded"
                  initial={{ width: 0 }}
                  animate={{ width: inView ? "2rem" : 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />

                {/* Card */}
                <motion.div
                  className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-l-4 border-indigo-400 cursor-pointer transition-all duration-300
                    hover:shadow-2xl hover:-translate-y-2 hover:ring-2 hover:ring-indigo-400`}
                >
                  <div className="flex items-center mb-2">
                    <img src={exp.logo} alt={exp.company} className="w-12 h-12 rounded-full mr-4" />
                    <div>
                      <h3 className="text-xl font-semibold">{exp.title}</h3>
                      <p className="text-indigo-600 dark:text-indigo-400 font-medium">{exp.company}</p>
                    </div>
                  </div>
                  <span className="text-gray-500 dark:text-gray-400 text-sm">{exp.duration}</span>

                  <ul className="mt-4 list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                    {exp.achievements.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-3">
                    {exp.skills.map((skill, i) => (
                      <div key={i} className="flex items-center gap-2 bg-indigo-100 dark:bg-indigo-700 px-3 py-1 rounded-full">
                        <img src={skill.logo} alt={skill.name} className="w-5 h-5" />
                        <span className="text-sm font-medium text-indigo-800 dark:text-indigo-200">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
