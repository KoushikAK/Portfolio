"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Timeline } from "@/components/ui/timeline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { 
  Github, 
  ExternalLink, 
  Mail, 
  Phone, 
  Linkedin, 
  Twitter, 
  Sparkles,
  ArrowRight,
  Loader2,
  Send,
  Calendar,
  Briefcase
} from "lucide-react";
import { toast, Toaster } from "sonner";

export default function PublicPortfolioPage() {
  const params = useParams();
  const router = useRouter();
  const username = params?.username;
  
  const [loading, setLoading] = useState(true);
  const [portfolio, setPortfolio] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  
  // Contact form state
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (username) {
      fetchPortfolio(username);
    }
  }, [username]);

  const fetchPortfolio = async (user) => {
    try {
      const res = await fetch(`/api/portfolio?username=${user}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setPortfolio(data.portfolio);
      } else {
        setPortfolio(null);
      }
    } catch (e) {
      setPortfolio(null);
    } finally {
      setLoading(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          ...contactForm
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("Message sent! The owner will read it in their dashboard.");
        setContactForm({ name: "", email: "", message: "" });
      } else {
        toast.error(data.error || "Failed to deliver message");
      }
    } catch (e) {
      toast.error("Error sending message");
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-slate-950 text-white min-h-screen flex flex-col items-center justify-center font-sans">
        <Loader2 className="h-10 w-10 text-indigo-500 animate-spin mb-4" />
        <p className="text-slate-400">Loading Portfolio...</p>
      </div>
    );
  }

  // Render 404 portfolio not found
  if (!portfolio) {
    return (
      <div className="bg-slate-950 text-white min-h-screen flex flex-col items-center justify-center px-4 text-center font-sans">
        <Sparkles className="h-16 w-16 text-indigo-500 animate-pulse mb-6" />
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Portfolio Not Found</h1>
        <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
          The public portfolio page `portfolify.dev/{username}` has not been created yet. You can build yours in seconds!
        </p>
        <Button size="lg" asChild className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 border-0 rounded-xl px-6 py-5 font-bold shadow-lg">
          <Link href="/register" className="flex items-center gap-2">
            Create Your Portfolio Now <ArrowRight className="h-5 w-5" />
          </Link>
        </Button>
      </div>
    );
  }

  // --- THEME SELECTOR PROPERTIES ---
  const theme = portfolio.settings?.theme || "sleek-dark";
  
  let styles = {
    bg: "bg-slate-950 text-white",
    cardBg: "bg-slate-900/40 border-slate-900/80 hover:border-slate-800",
    gradientText: "bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent",
    accentText: "text-indigo-400",
    accentBg: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400",
    glowBtn: "bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0 shadow-lg shadow-indigo-500/20",
    inputBg: "bg-slate-950/80 border-slate-900 focus:ring-indigo-500"
  };

  if (theme === "cyberpunk") {
    styles = {
      bg: "bg-black text-slate-100",
      cardBg: "bg-zinc-950 border-purple-500/20 hover:border-purple-500/70 shadow-lg shadow-purple-500/5",
      gradientText: "bg-gradient-to-r from-fuchsia-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent font-mono",
      accentText: "text-fuchsia-400 font-mono",
      accentBg: "bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-400 font-mono",
      glowBtn: "bg-purple-600 hover:bg-purple-700 text-white border border-purple-400/30 font-mono",
      inputBg: "bg-zinc-950 border-purple-950 focus:ring-purple-500 text-purple-200"
    };
  } else if (theme === "warm-amber") {
    styles = {
      bg: "bg-stone-950 text-stone-100",
      cardBg: "bg-stone-900/60 border-stone-850 hover:border-amber-900/40",
      gradientText: "bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent",
      accentText: "text-amber-500",
      accentBg: "bg-amber-500/10 border-amber-500/20 text-amber-500",
      glowBtn: "bg-amber-600 hover:bg-amber-500 text-stone-950 border-0 shadow-lg shadow-amber-600/20 font-bold",
      inputBg: "bg-stone-950 border-stone-900 focus:ring-amber-500"
    };
  } else if (theme === "indigo-waves") {
    styles = {
      bg: "bg-slate-950 text-slate-100",
      cardBg: "bg-indigo-950/20 border-indigo-950/60 hover:border-indigo-800/40",
      gradientText: "bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-500 bg-clip-text text-transparent",
      accentText: "text-blue-400",
      accentBg: "bg-blue-500/10 border-blue-500/20 text-blue-400",
      glowBtn: "bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0 shadow-lg shadow-blue-500/20",
      inputBg: "bg-slate-950 border-indigo-950 focus:ring-blue-500"
    };
  }

  // Map project data into format required by Timeline component
  const timelineData = portfolio.projects.map((project) => ({
    title: project.year || "2025",
    content: (
      <div className="text-left">
        <p className="mb-4 text-xs md:text-sm font-normal text-slate-300">
          {project.description}
        </p>
        
        {/* Render tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech?.map((tag, idx) => (
            <span key={idx} className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
              {tag}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {project.images?.map((src, idx) => (
            <motion.img
              key={idx}
              src={src}
              alt={project.title}
              width={500}
              height={500}
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelectedProject(project)}
              className="h-24 w-full rounded-xl cursor-pointer object-cover shadow-md md:h-44 transition-transform duration-300 border border-slate-800"
            />
          ))}
        </div>
      </div>
    )
  }));

  return (
    <div className={`min-h-screen ${styles.bg} font-sans relative pb-20 overflow-x-hidden`}>
      <Toaster position="top-right" theme="dark" />

      {/* Dynamic Background Circles */}
      <div className="absolute top-0 left-10 w-96 h-96 bg-indigo-500/5 rounded-full filter blur-3xl opacity-40 pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-500/5 rounded-full filter blur-3xl opacity-40 pointer-events-none"></div>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 px-6 max-w-5xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          {portfolio.profile.headshot && (
            <div className="mb-6 rounded-full p-1 border-2 border-indigo-500/30 shadow-2xl relative w-36 h-36 overflow-hidden">
              <img
                src={portfolio.profile.headshot}
                alt={portfolio.profile.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          )}

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Hi, I&apos;m{" "}
            <span className={styles.gradientText}>
              {portfolio.profile.name}
            </span>
          </h1>

          <h3 className={`text-xl md:text-2xl font-semibold mb-6 ${styles.accentText}`}>
            🚀 {portfolio.profile.title}
          </h3>

          <p className="text-slate-450 max-w-2xl text-base md:text-lg leading-relaxed mb-8">
            {portfolio.profile.bio}
          </p>

          {/* Social Profiles Grid */}
          <div className="flex gap-4 items-center justify-center flex-wrap">
            {portfolio.profile.socials?.github && (
              <SocialIconLink href={portfolio.profile.socials.github} icon={<Github size={20} />} />
            )}
            {portfolio.profile.socials?.linkedin && (
              <SocialIconLink href={portfolio.profile.socials.linkedin} icon={<Linkedin size={20} />} />
            )}
            {portfolio.profile.socials?.twitter && (
              <SocialIconLink href={portfolio.profile.socials.twitter} icon={<Twitter size={20} />} />
            )}
            {portfolio.profile.socials?.email && (
              <SocialIconLink href={`mailto:${portfolio.profile.socials.email}`} icon={<Mail size={20} />} />
            )}
            {portfolio.profile.socials?.phone && (
              <SocialIconLink href={`tel:${portfolio.profile.socials.phone}`} icon={<Phone size={20} />} />
            )}
          </div>
        </motion.div>
      </section>

      {/* ABOUT ME SECTION */}
      <section id="about" className="py-20 border-t border-slate-900/60 max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div className="space-y-4">
            <h2 className={`text-3xl font-extrabold ${styles.gradientText}`}>About Me</h2>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base">
              {portfolio.profile.bio}
            </p>
          </div>
          <div className="space-y-4">
            <h3 className={`text-xl font-bold ${styles.accentText}`}>My Philosophy</h3>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed italic mb-4">
              &ldquo;{portfolio.profile.philosophy}&rdquo;
            </p>
            {portfolio.profile.interests && (
              <div className="pt-2">
                <h4 className="text-sm font-bold text-slate-200 mb-1">Interests & Hobbies</h4>
                <p className="text-slate-400 text-sm">{portfolio.profile.interests}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-20 border-t border-slate-900/60 bg-slate-950/30">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className={`text-3xl font-extrabold mb-12 text-center ${styles.gradientText}`}>
            Skills & Technologies
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-left">
            {Object.keys(portfolio.skills).map((category, idx) => (
              <div key={idx} className={`p-6 rounded-2xl border ${styles.cardBg} transition duration-300`}>
                <h3 className={`text-lg font-bold mb-4 ${styles.accentText}`}>{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {portfolio.skills[category]?.map((skill, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-350">
                      {skill}
                    </span>
                  ))}
                  {(!portfolio.skills[category] || portfolio.skills[category].length === 0) && (
                    <span className="text-xs text-slate-650">No items</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      {timelineData.length > 0 && (
        <section id="projects" className="py-20 border-t border-slate-900/60 relative">
          <h2 className={`text-3xl font-extrabold mb-8 text-center ${styles.gradientText}`}>
            Project Timeline
          </h2>
          <div className="relative w-full overflow-hidden">
            <Timeline data={timelineData} />
          </div>
        </section>
      )}

      {/* EXPERIENCE SECTION */}
      {portfolio.experience?.length > 0 && (
        <section id="experience" className="py-20 border-t border-slate-900/60 max-w-4xl mx-auto px-6">
          <h2 className={`text-3xl font-extrabold mb-12 text-center ${styles.gradientText}`}>
            Professional Experience
          </h2>
          
          <div className="space-y-12 text-left relative pl-8 border-l border-slate-850">
            {portfolio.experience.map((exp, idx) => (
              <div key={idx} className="relative">
                {/* Timeline Dot icon */}
                <span className="absolute -left-12 top-1.5 w-8 h-8 rounded-full bg-slate-900 border border-indigo-500/30 flex items-center justify-center shadow-lg">
                  <Briefcase size={14} className={styles.accentText} />
                </span>

                <div className={`p-6 rounded-2xl border ${styles.cardBg} transition`}>
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-100 leading-snug">{exp.title}</h3>
                      <span className={`text-sm font-semibold ${styles.accentText}`}>{exp.company}</span>
                    </div>
                    <span className="text-xs text-slate-500 bg-slate-900 px-3 py-1 rounded-full font-medium border border-slate-800">
                      {exp.duration}
                    </span>
                  </div>

                  <ul className="list-disc list-inside space-y-2 text-slate-350 text-sm mb-4">
                    {exp.achievements?.map((ach, i) => (
                      <li key={i} className="leading-relaxed">{ach}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.skills?.map((sk, i) => (
                      <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                        {sk.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 border-t border-slate-900/60 max-w-2xl mx-auto px-6">
        <h2 className={`text-3xl font-extrabold mb-4 text-center ${styles.gradientText}`}>
          Let&apos;s Connect
        </h2>
        <p className="text-slate-400 text-sm md:text-base text-center mb-10">
          Got an opportunity or a question? Send me a message and let&apos;s connect.
        </p>

        <form onSubmit={handleContactSubmit} className={`p-8 rounded-3xl border ${styles.cardBg} space-y-4`}>
          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-slate-300">Name</label>
            <input
              type="text"
              required
              value={contactForm.name}
              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
              className={`w-full p-3 rounded-xl border bg-slate-950/80 focus:outline-none focus:ring-2 ${styles.inputBg} transition`}
              placeholder="Your Name"
            />
          </div>

          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-slate-300">Email Address</label>
            <input
              type="email"
              required
              value={contactForm.email}
              onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
              className={`w-full p-3 rounded-xl border bg-slate-950/80 focus:outline-none focus:ring-2 ${styles.inputBg} transition`}
              placeholder="name@example.com"
            />
          </div>

          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-slate-300">Message</label>
            <textarea
              required
              rows={4}
              value={contactForm.message}
              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              className={`w-full p-3 rounded-xl border bg-slate-950/80 focus:outline-none focus:ring-2 ${styles.inputBg} transition`}
              placeholder="Your inquiry details..."
            />
          </div>

          <Button
            type="submit"
            disabled={sending}
            className={`w-full py-6 rounded-xl font-bold flex justify-center items-center gap-2 transform active:scale-95 transition ${styles.glowBtn}`}
          >
            {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            Send Message
          </Button>
        </form>
      </section>

      {/* PROJECT DETAILS DIALOG */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-2xl bg-slate-900 border-slate-800 text-white p-6 rounded-xl">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-slate-100 flex items-center gap-2">
                  {selectedProject.title}
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">{selectedProject.year}</span>
                </DialogTitle>
              </DialogHeader>

              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {selectedProject.tech?.map((t, idx) => (
                  <Badge key={idx} variant="secondary" className="bg-slate-800 text-slate-300 border-slate-700/50">
                    {t}
                  </Badge>
                ))}
              </div>

              {/* Images list */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                {selectedProject.images?.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={selectedProject.title}
                    className="w-full h-32 rounded-lg object-cover border border-slate-800"
                  />
                ))}
              </div>

              {/* Action Links */}
              <div className="flex gap-4 mt-6">
                {selectedProject.github && (
                  <Button asChild className="bg-slate-800 hover:bg-slate-750 text-slate-200 gap-1.5 rounded-xl">
                    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                      <Github size={16} /> GitHub Code
                    </a>
                  </Button>
                )}
                {selectedProject.demo && selectedProject.demo !== "#" && (
                  <Button asChild className="bg-indigo-600 hover:bg-indigo-500 text-white gap-1.5 rounded-xl border-0">
                    <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  </Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function SocialIconLink({ href, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="p-3 bg-slate-900 border border-slate-800/80 rounded-full hover:bg-indigo-500 hover:text-white shadow-md transform hover:scale-110 transition duration-300 text-slate-400"
    >
      {icon}
    </a>
  );
}
