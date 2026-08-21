"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast, Toaster } from "sonner";
import { 
  Sparkles, 
  User, 
  FolderGit2, 
  Briefcase, 
  Code2, 
  Settings, 
  Mail, 
  Plus, 
  Trash2, 
  Edit3, 
  ExternalLink, 
  Eye, 
  Loader2,
  CheckCircle,
  LogOut
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [username, setUsername] = useState("");
  const [portfolio, setPortfolio] = useState({
    profile: { name: "", title: "", bio: "", philosophy: "", interests: "", headshot: "", socials: { linkedin: "", github: "", twitter: "", email: "", phone: "" } },
    skills: { Frontend: [], Backend: [], Databases: [], Tools: [] },
    projects: [],
    experience: [],
    settings: { theme: "sleek-dark" },
    messages: []
  });

  // Project Editor Form State
  const [editingProjectIndex, setEditingProjectIndex] = useState(null);
  const [projectForm, setProjectForm] = useState({ title: "", year: "", description: "", tech: "", github: "", demo: "" });
  const [showProjectForm, setShowProjectForm] = useState(false);

  // Experience Editor Form State
  const [editingExpIndex, setEditingExpIndex] = useState(null);
  const [expForm, setExpForm] = useState({ title: "", company: "", logo: "", duration: "", achievements: "", skills: "" });
  const [showExpForm, setShowExpForm] = useState(false);

  // Skills input helper
  const [newSkill, setNewSkill] = useState("");
  const [skillCategory, setSkillCategory] = useState("Frontend");

  useEffect(() => {
    const session = localStorage.getItem("portfolio_session");
    if (!session) {
      router.push("/login");
      return;
    }
    const data = JSON.parse(session);
    setUsername(data.username);
    fetchPortfolio(data.username);
  }, []);

  const fetchPortfolio = async (user) => {
    try {
      const res = await fetch(`/api/portfolio?username=${user}`);
      const data = await res.json();
      if (res.ok && data.success) {
        // Ensure structure is robust
        const p = data.portfolio;
        p.profile = p.profile || {};
        p.profile.socials = p.profile.socials || {};
        p.skills = p.skills || { Frontend: [], Backend: [], Databases: [], Tools: [] };
        p.projects = p.projects || [];
        p.experience = p.experience || [];
        p.settings = p.settings || { theme: "sleek-dark" };
        p.messages = p.messages || [];
        setPortfolio(p);
      } else {
        toast.error("Failed to load portfolio details");
      }
    } catch (e) {
      toast.error("Error connecting to database");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (updatedPortfolio = portfolio) => {
    setSaving(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, data: updatedPortfolio }),
      });
      const resData = await res.json();
      if (res.ok && resData.success) {
        toast.success("All changes saved successfully!");
      } else {
        toast.error(resData.error || "Failed to save changes");
      }
    } catch (e) {
      toast.error("Network error saving changes");
    } finally {
      setSaving(false);
    }
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setPortfolio({
      ...portfolio,
      profile: {
        ...portfolio.profile,
        [name]: value
      }
    });
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setPortfolio({
      ...portfolio,
      profile: {
        ...portfolio.profile,
        socials: {
          ...portfolio.profile.socials,
          [name]: value
        }
      }
    });
  };

  const handleSettingsChange = (theme) => {
    const updated = {
      ...portfolio,
      settings: { ...portfolio.settings, theme }
    };
    setPortfolio(updated);
    handleSave(updated);
  };

  // --- PROJECTS CRUD ---
  const openNewProject = () => {
    setEditingProjectIndex(null);
    setProjectForm({ title: "", year: new Date().getFullYear().toString(), description: "", tech: "", github: "", demo: "" });
    setShowProjectForm(true);
  };

  const openEditProject = (idx) => {
    const proj = portfolio.projects[idx];
    setEditingProjectIndex(idx);
    setProjectForm({
      title: proj.title || "",
      year: proj.year || "",
      description: proj.description || "",
      tech: Array.isArray(proj.tech) ? proj.tech.join(", ") : "",
      github: proj.github || "",
      demo: proj.demo || ""
    });
    setShowProjectForm(true);
  };

  const saveProject = () => {
    if (!projectForm.title || !projectForm.description) {
      toast.error("Please fill in the project title and description");
      return;
    }

    const techArray = projectForm.tech
      ? projectForm.tech.split(",").map(t => t.trim()).filter(Boolean)
      : [];

    const projectData = {
      title: projectForm.title,
      year: projectForm.year,
      description: projectForm.description,
      tech: techArray,
      images: [
        `https://placehold.co/500x500/4F46E5/FFFFFF?text=${encodeURIComponent(projectForm.title)}`,
        `https://placehold.co/500x500/818CF8/FFFFFF?text=Preview`
      ],
      github: projectForm.github,
      demo: projectForm.demo
    };

    const newProjects = [...portfolio.projects];
    if (editingProjectIndex !== null) {
      newProjects[editingProjectIndex] = projectData;
    } else {
      newProjects.unshift(projectData);
    }

    const updated = { ...portfolio, projects: newProjects };
    setPortfolio(updated);
    setShowProjectForm(false);
    handleSave(updated);
  };

  const deleteProject = (idx) => {
    const newProjects = portfolio.projects.filter((_, i) => i !== idx);
    const updated = { ...portfolio, projects: newProjects };
    setPortfolio(updated);
    handleSave(updated);
  };

  // --- EXPERIENCE CRUD ---
  const openNewExp = () => {
    setEditingExpIndex(null);
    setExpForm({ title: "", company: "", logo: "", duration: "", achievements: "", skills: "" });
    setShowExpForm(true);
  };

  const openEditExp = (idx) => {
    const exp = portfolio.experience[idx];
    setEditingExpIndex(idx);
    setExpForm({
      title: exp.title || "",
      company: exp.company || "",
      logo: exp.logo || "",
      duration: exp.duration || "",
      achievements: Array.isArray(exp.achievements) ? exp.achievements.join("\n") : "",
      skills: Array.isArray(exp.skills) ? exp.skills.map(s => s.name).join(", ") : ""
    });
    setShowExpForm(true);
  };

  const saveExp = () => {
    if (!expForm.title || !expForm.company) {
      toast.error("Please fill in Job Title and Company");
      return;
    }

    const achievementsArray = expForm.achievements
      ? expForm.achievements.split("\n").map(a => a.trim()).filter(Boolean)
      : [];

    const skillsArray = expForm.skills
      ? expForm.skills.split(",").map(s => ({
          name: s.trim(),
          logo: `https://placehold.co/24x24/4F46E5/FFFFFF?text=${encodeURIComponent(s.trim().substring(0,2))}`
        })).filter(s => s.name)
      : [];

    const expData = {
      title: expForm.title,
      company: expForm.company,
      logo: expForm.logo || "https://via.placeholder.com/50",
      duration: expForm.duration,
      achievements: achievementsArray,
      skills: skillsArray
    };

    const newExperience = [...portfolio.experience];
    if (editingExpIndex !== null) {
      newExperience[editingExpIndex] = expData;
    } else {
      newExperience.unshift(expData);
    }

    const updated = { ...portfolio, experience: newExperience };
    setPortfolio(updated);
    setShowExpForm(false);
    handleSave(updated);
  };

  const deleteExp = (idx) => {
    const newExp = portfolio.experience.filter((_, i) => i !== idx);
    const updated = { ...portfolio, experience: newExp };
    setPortfolio(updated);
    handleSave(updated);
  };

  // --- SKILLS DYNAMICS ---
  const addSkill = () => {
    if (!newSkill.trim()) return;
    const cat = skillCategory;
    const list = portfolio.skills[cat] || [];
    
    if (list.includes(newSkill.trim())) {
      toast.error("Skill already exists in this category");
      return;
    }

    const updated = {
      ...portfolio,
      skills: {
        ...portfolio.skills,
        [cat]: [...list, newSkill.trim()]
      }
    };
    setPortfolio(updated);
    setNewSkill("");
    handleSave(updated);
  };

  const deleteSkill = (cat, item) => {
    const updated = {
      ...portfolio,
      skills: {
        ...portfolio.skills,
        [cat]: portfolio.skills[cat].filter(s => s !== item)
      }
    };
    setPortfolio(updated);
    handleSave(updated);
  };

  const handleLogout = () => {
    localStorage.removeItem("portfolio_session");
    router.push("/");
  };

  if (loading) {
    return (
      <div className="bg-slate-950 text-white min-h-screen flex flex-col items-center justify-center font-sans">
        <Loader2 className="h-10 w-10 text-indigo-500 animate-spin mb-4" />
        <p className="text-slate-400">Loading Portfolify Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 text-white min-h-screen pt-24 font-sans flex flex-col md:flex-row">
      <Toaster position="top-right" theme="dark" />

      {/* DASHBOARD SIDEBAR */}
      <aside className="w-full md:w-64 border-r border-slate-900 bg-slate-950/80 shrink-0 p-6 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-8">
            <Sparkles className="h-5 w-5 text-indigo-500 animate-pulse" />
            <span className="text-lg font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              Workspace Panel
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <SidebarBtn icon={<User size={18} />} text="Profile details" active={activeTab === "profile"} onClick={() => setActiveTab("profile")} />
            <SidebarBtn icon={<FolderGit2 size={18} />} text="Project timeline" active={activeTab === "projects"} onClick={() => setActiveTab("projects")} />
            <SidebarBtn icon={<Code2 size={18} />} text="Skills list" active={activeTab === "skills"} onClick={() => setActiveTab("skills")} />
            <SidebarBtn icon={<Briefcase size={18} />} text="Job experience" active={activeTab === "experience"} onClick={() => setActiveTab("experience")} />
            <SidebarBtn icon={<Settings size={18} />} text="Customization" active={activeTab === "settings"} onClick={() => setActiveTab("settings")} />
            <SidebarBtn icon={<Mail size={18} />} text="Messages Inbox" active={activeTab === "messages"} badge={portfolio.messages?.length} onClick={() => setActiveTab("messages")} />
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 mt-6 md:mt-0">
          <div className="flex items-center gap-3 mb-4 bg-slate-900/40 p-3 rounded-xl border border-slate-800/60">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold uppercase select-none">
              {portfolio.profile.name.substring(0, 2)}
            </div>
            <div className="truncate">
              <h4 className="text-sm font-bold truncate leading-none mb-1">{portfolio.profile.name}</h4>
              <span className="text-xs text-slate-500 font-mono">@{username}</span>
            </div>
          </div>
          <Button variant="destructive" size="sm" className="w-full gap-1.5 rounded-xl py-5" onClick={handleLogout}>
            <LogOut size={16} /> Sign Out
          </Button>
        </div>
      </aside>

      {/* DASHBOARD CONTENT AREA */}
      <main className="flex-1 p-6 md:p-10 max-w-5xl">
        {/* HEADER BAR */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-slate-900 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold capitalize leading-none mb-2">
              {activeTab}
            </h1>
            <p className="text-slate-400 text-sm">
              Manage and configure your developer showcase settings.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="rounded-xl border-slate-800 hover:bg-slate-900" asChild>
              <a href={`/${username}`} target="_blank" className="flex items-center gap-1.5 text-xs">
                <Eye size={14} /> View Live Profile <ExternalLink size={12} />
              </a>
            </Button>
            <Button size="sm" disabled={saving} className="bg-indigo-600 hover:bg-indigo-500 rounded-xl px-5 text-xs font-bold gap-1.5" onClick={() => handleSave()}>
              {saving ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle size={14} />}
              Save Changes
            </Button>
          </div>
        </div>

        {/* TAB VIEWS */}

        {/* 1. PROFILE TAB */}
        {activeTab === "profile" && (
          <div className="space-y-6">
            <Card className="bg-slate-900/40 border-slate-900">
              <CardHeader>
                <CardTitle className="text-lg text-indigo-400">Basic details</CardTitle>
                <CardDescription>Introduce yourself to recruiters and page visitors.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputWrapper label="Full Name">
                  <input type="text" name="name" value={portfolio.profile.name} onChange={handleProfileChange} className="dash-input" placeholder="Koushik" />
                </InputWrapper>
                <InputWrapper label="Professional Job Title">
                  <input type="text" name="title" value={portfolio.profile.title} onChange={handleProfileChange} className="dash-input" placeholder="Frontend Developer" />
                </InputWrapper>
                <InputWrapper label="Profile Image URL">
                  <input type="text" name="headshot" value={portfolio.profile.headshot} onChange={handleProfileChange} className="dash-input" placeholder="/Koushik pic.jpg" />
                </InputWrapper>
                <div className="col-span-1 md:col-span-2 space-y-1.5 text-left">
                  <label className="text-sm font-semibold text-slate-300">Bio Statement</label>
                  <textarea name="bio" value={portfolio.profile.bio} onChange={handleProfileChange} rows={3} className="dash-input" placeholder="Tell us about yourself..." />
                </div>
                <div className="col-span-1 md:col-span-2 space-y-1.5 text-left">
                  <label className="text-sm font-semibold text-slate-300">Professional Philosophy</label>
                  <textarea name="philosophy" value={portfolio.profile.philosophy} onChange={handleProfileChange} rows={3} className="dash-input" placeholder="My professional philosophy revolves around..." />
                </div>
                <div className="col-span-1 md:col-span-2 space-y-1.5 text-left">
                  <label className="text-sm font-semibold text-slate-300">Interests & Hobbies</label>
                  <textarea name="interests" value={portfolio.profile.interests} onChange={handleProfileChange} rows={2} className="dash-input" placeholder="Outside of coding..." />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/40 border-slate-900">
              <CardHeader>
                <CardTitle className="text-lg text-indigo-400">Social Media & Contacts</CardTitle>
                <CardDescription>Link your profiles so users can reach out.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputWrapper label="Email Address">
                  <input type="email" name="email" value={portfolio.profile.socials.email} onChange={handleSocialChange} className="dash-input" />
                </InputWrapper>
                <InputWrapper label="Phone Number">
                  <input type="text" name="phone" value={portfolio.profile.socials.phone} onChange={handleSocialChange} className="dash-input" />
                </InputWrapper>
                <InputWrapper label="GitHub URL">
                  <input type="text" name="github" value={portfolio.profile.socials.github} onChange={handleSocialChange} className="dash-input" />
                </InputWrapper>
                <InputWrapper label="LinkedIn URL">
                  <input type="text" name="linkedin" value={portfolio.profile.socials.linkedin} onChange={handleSocialChange} className="dash-input" />
                </InputWrapper>
                <InputWrapper label="Twitter / X URL">
                  <input type="text" name="twitter" value={portfolio.profile.socials.twitter} onChange={handleSocialChange} className="dash-input" />
                </InputWrapper>
              </CardContent>
            </Card>
          </div>
        )}

        {/* 2. PROJECTS TAB */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-300">Showcase list</h3>
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500 rounded-xl gap-1.5 text-xs font-bold" onClick={openNewProject}>
                <Plus size={14} /> Add Project
              </Button>
            </div>

            {showProjectForm && (
              <Card className="bg-slate-900/60 border-slate-800 p-6 space-y-4">
                <h4 className="font-bold text-indigo-400">{editingProjectIndex !== null ? "Edit Project Details" : "Add New Project"}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputWrapper label="Project Title">
                    <input type="text" value={projectForm.title} onChange={(e) => setProjectForm({...projectForm, title: e.target.value})} className="dash-input" placeholder="e.g. Spott" />
                  </InputWrapper>
                  <InputWrapper label="Release Year">
                    <input type="text" value={projectForm.year} onChange={(e) => setProjectForm({...projectForm, year: e.target.value})} className="dash-input" placeholder="e.g. 2025" />
                  </InputWrapper>
                  <div className="col-span-1 md:col-span-2 space-y-1.5 text-left">
                    <label className="text-sm font-semibold text-slate-300">Description</label>
                    <textarea value={projectForm.description} onChange={(e) => setProjectForm({...projectForm, description: e.target.value})} rows={3} className="dash-input" />
                  </div>
                  <div className="col-span-1 md:col-span-2 space-y-1.5 text-left">
                    <label className="text-sm font-semibold text-slate-300">Technologies Used (comma separated)</label>
                    <input type="text" value={projectForm.tech} onChange={(e) => setProjectForm({...projectForm, tech: e.target.value})} className="dash-input" placeholder="Next.js, React, Tailwind CSS" />
                  </div>
                  <InputWrapper label="GitHub Repository URL">
                    <input type="text" value={projectForm.github} onChange={(e) => setProjectForm({...projectForm, github: e.target.value})} className="dash-input" />
                  </InputWrapper>
                  <InputWrapper label="Live Demo URL">
                    <input type="text" value={projectForm.demo} onChange={(e) => setProjectForm({...projectForm, demo: e.target.value})} className="dash-input" placeholder="https://" />
                  </InputWrapper>
                </div>
                <div className="flex gap-3 justify-end pt-3">
                  <Button variant="ghost" size="sm" onClick={() => setShowProjectForm(false)} className="rounded-xl">Cancel</Button>
                  <Button size="sm" onClick={saveProject} className="bg-indigo-600 hover:bg-indigo-500 rounded-xl px-5">Save Project</Button>
                </div>
              </Card>
            )}

            <div className="grid grid-cols-1 gap-4">
              {portfolio.projects.map((proj, idx) => (
                <div key={idx} className="bg-slate-900/30 p-5 rounded-xl border border-slate-900/60 flex items-center justify-between gap-4">
                  <div className="truncate text-left">
                    <div className="flex items-center gap-2 mb-1.5">
                      <h4 className="font-bold text-slate-200 truncate">{proj.title}</h4>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700/50">{proj.year}</span>
                    </div>
                    <p className="text-slate-400 text-xs truncate max-w-lg mb-2">{proj.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tech?.map((t, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/10">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button variant="ghost" size="sm" className="rounded-xl p-2.5 border border-slate-800 hover:bg-slate-900/80" onClick={() => openEditProject(idx)}>
                      <Edit3 size={14} className="text-slate-400" />
                    </Button>
                    <Button variant="destructive" size="sm" className="rounded-xl p-2.5" onClick={() => deleteProject(idx)}>
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. SKILLS TAB */}
        {activeTab === "skills" && (
          <div className="space-y-8">
            <Card className="bg-slate-900/40 border-slate-900 p-6">
              <h3 className="font-bold text-lg mb-4 text-indigo-400">Add New Skill Item</h3>
              <div className="flex flex-col sm:flex-row gap-4 items-end">
                <div className="flex-1 space-y-1.5 text-left w-full">
                  <label className="text-sm font-semibold text-slate-300">Skill Name</label>
                  <input type="text" value={newSkill} onChange={(e) => setNewSkill(e.target.value)} className="dash-input" placeholder="e.g. GraphQL" />
                </div>
                <div className="space-y-1.5 text-left w-full sm:w-48">
                  <label className="text-sm font-semibold text-slate-300">Category</label>
                  <select value={skillCategory} onChange={(e) => setSkillCategory(e.target.value)} className="dash-input select-native">
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Databases">Databases</option>
                    <option value="Tools">Tools</option>
                  </select>
                </div>
                <Button className="bg-indigo-600 hover:bg-indigo-500 rounded-xl py-6 px-6 font-bold w-full sm:w-auto" onClick={addSkill}>
                  Add Skill
                </Button>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.keys(portfolio.skills).map((cat) => (
                <Card key={cat} className="bg-slate-900/20 border-slate-900">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base text-slate-300">{cat}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {portfolio.skills[cat]?.map((skill) => (
                      <span key={skill} className="flex items-center gap-1.5 text-xs font-semibold pl-3 pr-1.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                        {skill}
                        <button className="p-0.5 hover:bg-slate-800 rounded-full text-slate-500 hover:text-red-400 transition" onClick={() => deleteSkill(cat, skill)}>
                          <Trash2 size={12} />
                        </button>
                      </span>
                    ))}
                    {(!portfolio.skills[cat] || portfolio.skills[cat].length === 0) && (
                      <span className="text-xs text-slate-600 font-medium">No skills added yet.</span>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* 4. EXPERIENCE TAB */}
        {activeTab === "experience" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-300">Career timeline</h3>
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500 rounded-xl gap-1.5 text-xs font-bold" onClick={openNewExp}>
                <Plus size={14} /> Add Experience
              </Button>
            </div>

            {showExpForm && (
              <Card className="bg-slate-900/60 border-slate-800 p-6 space-y-4">
                <h4 className="font-bold text-indigo-400">{editingExpIndex !== null ? "Edit Experience Details" : "Add Experience Details"}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputWrapper label="Job Title">
                    <input type="text" value={expForm.title} onChange={(e) => setExpForm({...expForm, title: e.target.value})} className="dash-input" placeholder="e.g. Senior Frontend Developer" />
                  </InputWrapper>
                  <InputWrapper label="Company Name">
                    <input type="text" value={expForm.company} onChange={(e) => setExpForm({...expForm, company: e.target.value})} className="dash-input" placeholder="e.g. Stripe" />
                  </InputWrapper>
                  <InputWrapper label="Duration Dates">
                    <input type="text" value={expForm.duration} onChange={(e) => setExpForm({...expForm, duration: e.target.value})} className="dash-input" placeholder="e.g. Jan 2024 - Present" />
                  </InputWrapper>
                  <InputWrapper label="Company Logo Link">
                    <input type="text" value={expForm.logo} onChange={(e) => setExpForm({...expForm, logo: e.target.value})} className="dash-input" placeholder="https://via.placeholder.com/50" />
                  </InputWrapper>
                  <div className="col-span-1 md:col-span-2 space-y-1.5 text-left">
                    <label className="text-sm font-semibold text-slate-300">Achievements (one per line)</label>
                    <textarea value={expForm.achievements} onChange={(e) => setExpForm({...expForm, achievements: e.target.value})} rows={3} className="dash-input" placeholder="Led a development team..." />
                  </div>
                  <div className="col-span-1 md:col-span-2 space-y-1.5 text-left">
                    <label className="text-sm font-semibold text-slate-300">Tags/Skills Used (comma separated)</label>
                    <input type="text" value={expForm.skills} onChange={(e) => setExpForm({...expForm, skills: e.target.value})} className="dash-input" placeholder="React, TypeScript, GraphQL" />
                  </div>
                </div>
                <div className="flex gap-3 justify-end pt-3">
                  <Button variant="ghost" size="sm" onClick={() => setShowExpForm(false)} className="rounded-xl">Cancel</Button>
                  <Button size="sm" onClick={saveExp} className="bg-indigo-600 hover:bg-indigo-500 rounded-xl px-5">Save Job</Button>
                </div>
              </Card>
            )}

            <div className="grid grid-cols-1 gap-4">
              {portfolio.experience.map((exp, idx) => (
                <div key={idx} className="bg-slate-900/30 p-5 rounded-xl border border-slate-900/60 flex items-center justify-between gap-4">
                  <div className="truncate text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-slate-200 truncate">{exp.title}</h4>
                      <span className="text-xs text-indigo-400 font-semibold">{exp.company}</span>
                    </div>
                    <span className="text-slate-500 text-[11px] block mb-2">{exp.duration}</span>
                    <p className="text-slate-400 text-xs truncate max-w-lg mb-2">{exp.achievements?.join(" | ")}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button variant="ghost" size="sm" className="rounded-xl p-2.5 border border-slate-800 hover:bg-slate-900/80" onClick={() => openEditExp(idx)}>
                      <Edit3 size={14} className="text-slate-400" />
                    </Button>
                    <Button variant="destructive" size="sm" className="rounded-xl p-2.5" onClick={() => deleteExp(idx)}>
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. SETTINGS/CUSTOMIZATION TAB */}
        {activeTab === "settings" && (
          <div className="space-y-6">
            <Card className="bg-slate-900/40 border-slate-900">
              <CardHeader>
                <CardTitle className="text-lg text-indigo-400">Design Customization & Theme Selection</CardTitle>
                <CardDescription>Change the theme template of your public developer profile.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ThemeSelectorCard title="Sleek space Dark" name="sleek-dark" selected={portfolio.settings.theme === "sleek-dark"} color="from-[#090d16] to-[#0f172a]" onClick={() => handleSettingsChange("sleek-dark")} />
                <ThemeSelectorCard title="Cyberpunk Neon Grid" name="cyberpunk" selected={portfolio.settings.theme === "cyberpunk"} color="from-[#050505] to-[#12071a] border-purple-500/30" onClick={() => handleSettingsChange("cyberpunk")} />
                <ThemeSelectorCard title="Warm Amber Glow" name="warm-amber" selected={portfolio.settings.theme === "warm-amber"} color="from-[#120703] to-[#241203]" onClick={() => handleSettingsChange("warm-amber")} />
                <ThemeSelectorCard title="Royal Indigo Waves" name="indigo-waves" selected={portfolio.settings.theme === "indigo-waves"} color="from-[#020617] to-[#1e1b4b]" onClick={() => handleSettingsChange("indigo-waves")} />
              </CardContent>
            </Card>

            <Card className="bg-indigo-950/20 border-indigo-500/20 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl">
              <div className="text-left">
                <h4 className="font-bold text-indigo-400 mb-1">Your Portfolio URL</h4>
                <p className="text-sm text-slate-300">Share this link directly on your resume, LinkedIn, or Twitter.</p>
                <code className="text-xs bg-slate-950 p-2.5 rounded-lg border border-slate-800 block mt-3 text-indigo-300 font-mono">
                  {typeof window !== 'undefined' ? `${window.location.origin}/${username}` : `portfolify.dev/${username}`}
                </code>
              </div>
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-500 rounded-xl gap-2 font-bold w-full sm:w-auto" asChild>
                <a href={`/${username}`} target="_blank">
                  Open Public Profile <ExternalLink size={16} />
                </a>
              </Button>
            </Card>
          </div>
        )}

        {/* 6. MESSAGES INBOX TAB */}
        {activeTab === "messages" && (
          <div className="space-y-6">
            <Card className="bg-slate-900/40 border-slate-900 p-6 text-left">
              <h3 className="font-bold text-lg mb-2 text-indigo-400">Incoming Contact Logs</h3>
              <p className="text-slate-400 text-sm">
                Recruiters and visitors submitting the contact form on your portfolio page will appear here.
              </p>
            </Card>

            <div className="flex flex-col gap-4">
              {portfolio.messages?.map((msg) => (
                <div key={msg.id} className="bg-slate-900/30 p-5 rounded-xl border border-slate-900 flex flex-col gap-3 text-left">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div>
                      <h4 className="font-bold text-slate-200">{msg.name}</h4>
                      <a href={`mailto:${msg.email}`} className="text-xs text-indigo-400 hover:underline">{msg.email}</a>
                    </div>
                    <span className="text-xs text-slate-500 font-mono">
                      {new Date(msg.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-slate-300 text-sm bg-slate-950/60 p-4 rounded-xl border border-slate-900/50 leading-relaxed">
                    {msg.message}
                  </p>
                </div>
              ))}

              {(!portfolio.messages || portfolio.messages.length === 0) && (
                <div className="text-center py-12 text-slate-600 font-medium">
                  No messages received yet. Your inbox is clean!
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function SidebarBtn({ icon, text, active, onClick, badge }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-semibold transition text-left gap-3
        ${active 
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
          : 'text-slate-400 hover:bg-slate-900/40 hover:text-slate-200'}`}
    >
      <div className="flex items-center gap-3">
        {icon}
        <span>{text}</span>
      </div>
      {badge !== undefined && badge > 0 && (
        <span className="bg-pink-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">
          {badge}
        </span>
      )}
    </button>
  );
}

function ThemeSelectorCard({ title, name, selected, color, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`p-6 rounded-2xl border cursor-pointer bg-gradient-to-tr ${color} transition duration-300 transform active:scale-98
        ${selected 
          ? 'border-indigo-500 ring-2 ring-indigo-500/30 shadow-indigo-500/20 shadow-xl' 
          : 'border-slate-800 hover:border-slate-700 shadow-md'}`}
    >
      <div className="flex justify-between items-center mb-4">
        <h4 className="font-bold text-slate-200">{title}</h4>
        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selected ? 'border-indigo-500 bg-indigo-500' : 'border-slate-600'}`}>
          {selected && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
        </div>
      </div>
      <div className="h-10 w-full bg-slate-950/40 border border-slate-800/40 rounded-lg flex items-center gap-1.5 px-3">
        <div className="w-2.5 h-2.5 rounded-full bg-slate-700/80"></div>
        <div className="h-2 w-16 bg-slate-700/60 rounded"></div>
      </div>
    </div>
  );
}

function InputWrapper({ label, children }) {
  return (
    <div className="space-y-1.5 text-left w-full">
      <label className="text-sm font-semibold text-slate-300">{label}</label>
      {children}
    </div>
  );
}
