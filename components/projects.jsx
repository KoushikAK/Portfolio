"use client";

import React, { useState } from "react";
import { Timeline } from "@/components/ui/timeline";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export function ProjectsTimeline() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Zephyr - AI App Builder",
      year: "2025",
      description:
        "An AI-powered application builder that transforms natural language prompts into functional, styled web applications with real-time preview and instant code generation.",
      tech: ["Next.js", "React", "Tailwind CSS", "AI / LLMs", "TypeScript"],
      images: [
        "https://placehold.co/500x500/4F46E5/FFFFFF?text=Zephyr+AI+Builder",
        "https://placehold.co/500x500/818CF8/FFFFFF?text=Generated+App+Preview",
      ],
      github: "https://github.com/KoushikAK/Zephyr-AI-App-Builder",
      demo: "https://zephyr-ai-app-builder.vercel.app/",
    },
    {
      title: "Spott - AI Event Organizer Platform",
      year: "2025",
      description:
        "An AI-powered event management platform enabling seamless event creation, real-time discovery, automated ticket registration, dynamic dashboards, and QR-based attendee check-ins.",
      tech: ["Next.js", "React", "Tailwind CSS", "Convex", "Clerk", "AI"],
      images: [
        "https://placehold.co/500x500/3B82F6/FFFFFF?text=Spott+Event+Platform",
        "https://placehold.co/500x500/60A5FA/FFFFFF?text=Attendee+Dashboard",
      ],
      github:
        "https://github.com/KoushikAK/AI-Powered-Event-Organizer-Platform",
      demo: "https://spott.vercel.app",
    },
    {
      title: "Pixxel - AI-Powered Image Editor",
      year: "2025",
      description:
        "An intuitive, web-based image editor leveraging AI for advanced features like generative fill, background removal, and smart resizing. Built with a modern tech stack to provide a seamless and powerful user experience.",
      tech: [
        "Next.js",
        "Tailwind CSS",
        "shadcn/ui",
        "Clerk",
        "Convex",
        "Fabric.js",
      ],
      images: [
        "https://placehold.co/500x500/4F46E5/FFFFFF?text=Pixxel",
        "https://placehold.co/500x500/4F46E5/FFFFFF?text=AI+Editing+Tools",
      ],
      github: "https://github.com/KoushikAK/pixxel",
      demo: "https://ai-powered-event-organizer-platform-tbq1-p6znh0mja.vercel.app/",
    },
    {
      title: "Creatr - Content Creation Platform",
      year: "2025",
      description:
        "A digital creator platform designed to streamline content workflows, manage creator assets, and enhance digital publishing through modern full-stack web technologies.",
      tech: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Node.js"],
      images: [
        "https://placehold.co/500x500/4F46E5/FFFFFF?text=Creatr+Platform",
        "https://placehold.co/500x500/818CF8/FFFFFF?text=Content+Editor",
      ],
      github: "https://github.com/KoushikAK/Creatr",
      demo: "#",
    },
    {
      title: "Klimate - Weather Dashboard",
      year: "2025",
      description:
        "A dynamic and responsive weather dashboard that provides real-time weather information and forecasts. Features include city search, geolocation, and favorite cities.",
      tech: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Shadcn UI",
        "Recharts",
      ],
      images: [
        "https://placehold.co/500x500/3B82F6/FFFFFF?text=Weather+UI",
        "https://placehold.co/500x500/60A5FA/FFFFFF?text=Forecast+Charts",
      ],
      github: "https://github.com/KoushikAK/klimate",
      demo: "#",
    },
    {
      title: "Sensai - AI Career Assistant",
      year: "2025",
      description:
        "An AI-powered career assistant designed to help users navigate their professional journey. It provides tools for building optimized resumes, generating tailored cover letters, and preparing for interviews with mock quizzes.",
      tech: [
        "Next.js",
        "Tailwind CSS",
        "shadcn/ui",
        "Clerk",
        "Prisma",
        "PostgreSQL",
        "Google Generative AI (Gemini)",
      ],
      images: [
        "https://placehold.co/500x500/4F46E5/FFFFFF?text=Gemini+Generated+Image",
        "https://placehold.co/500x500/818CF8/FFFFFF?text=AI+Dashboard",
      ],
      github: "https://github.com/KoushikAK/sensai---ai-career-assistant",
      demo: "#",
    },
    {
      title: "Blockchain for Crime Evidence Management",
      year: "2025",
      description:
        "A decentralized application to ensure the integrity and chain of custody for crime evidence using Ethereum smart contracts and IPFS for tamper-proof storage and tracking.",
      tech: [
        "Ethereum",
        "Solidity",
        "IPFS",
        "Flask",
        "Web3.py",
        "Truffle",
        "Ganache",
      ],
      images: [
        "https://placehold.co/500x500/6366F1/FFFFFF?text=Blockchain",
        "https://placehold.co/500x500/818CF8/FFFFFF?text=Evidence+Ledger",
      ],
      github:
        "https://github.com/KoushikAK/Crime_evidence_management_using_BlockchainAndIPFS",
      demo: "#",
    },
    {
      title: "Mars - Secure User Management Web App",
      year: "2025",
      description:
        "Built a secure, full-stack web application for user registration, login, and profile management using a classic Java web stack, featuring SHA-256 password hashing and session management.",
      tech: ["Java Servlets", "JSP", "MySQL", "HTML", "CSS", "JavaScript"],
      images: [
        "https://placehold.co/500x500/F59E0B/FFFFFF?text=Secure+Auth",
        "https://placehold.co/500x500/FBBF24/FFFFFF?text=Java+Web+App",
      ],
      github: "https://github.com/KoushikAK",
      demo: "#",
    },
    {
      title: "Brain Tumor Detection using Deep Learning",
      year: "2024",
      description:
        "Engineered a web-based diagnostic tool using a CNN model to classify brain tumors from MRI scans. The platform features a React UI for image uploads and a Flask API for model inference.",
      tech: ["Python", "TensorFlow", "Keras", "ReactJS", "Flask", "HTML/CSS"],
      images: [
        "https://placehold.co/500x500/10B981/FFFFFF?text=AI+Model",
        "https://placehold.co/500x500/34D399/FFFFFF?text=Medical+Imaging+UI",
      ],
      github: "https://github.com/KoushikAK/Brain-tumor-detection-using-CNN",
      demo: "#",
    },
    {
      title: "Object Detection using AI",
      year: "2023",
      description:
        "An AI-based object detection application designed to identify and classify various objects within an image with high accuracy, utilizing advanced deep learning models for real-time detection.",
      tech: ["Python", "OpenCV", "NumPy", "Deep Learning"],
      images: [
        "https://placehold.co/500x500/FF6347/FFFFFF?text=Object+Detection",
        "https://placehold.co/500x500/FFA07A/FFFFFF?text=AI+Vision",
      ],
      github:
        "https://github.com/KoushikAK/object-detection-using-artificial-intelligence-main",
      demo: "#",
    },
  ];

  const data = projects.map((project) => ({
    title: project.year,
    content: (
      <div>
        <p className="mb-6 text-xs md:text-sm font-normal text-neutral-800 dark:text-neutral-200">
          {project.description}
        </p>
        <div className="grid grid-cols-2 gap-4">
          {project.images.map((src, idx) => (
            <motion.img
              key={idx}
              src={src}
              alt={project.title}
              width={500}
              height={500}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedProject(project)}
              className="h-24 w-full rounded-xl cursor-pointer object-cover shadow-lg md:h-44 lg:h-56 transition-transform duration-300"
            />
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <section id="projects" className="w-full relative py-16">
      <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
        🚀 My Projects
      </h2>

      <div className="relative w-full overflow-hidden">
        <Timeline data={data} />
      </div>

      {/* Project Details Modal */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={() => setSelectedProject(null)}
      >
        <DialogContent className="max-w-2xl bg-white dark:bg-neutral-900 shadow-xl rounded-xl p-6">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-semibold">
                  {selectedProject.title}
                </DialogTitle>
              </DialogHeader>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                {selectedProject.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-4">
                {selectedProject.tech.map((tech, idx) => (
                  <Badge key={idx} variant="secondary" className="px-3 py-1">
                    {tech}
                  </Badge>
                ))}
              </div>

              {/* Project Images */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                {selectedProject.images.map((src, idx) => (
                  <motion.img
                    key={idx}
                    src={src}
                    alt={selectedProject.title}
                    whileHover={{ scale: 1.05 }}
                    className="w-full h-32 rounded-lg object-cover shadow-md"
                  />
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-6">
                <Button asChild>
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Github size={18} /> GitHub
                  </a>
                </Button>
                <Button asChild variant="secondary">
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <ExternalLink size={18} /> Live Demo
                  </a>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
