import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

// Ensure db directory and file exist with seeded default data
function initDb() {
  const dirPath = path.dirname(DB_PATH);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  if (!fs.existsSync(DB_PATH)) {
    const seedData = {
      users: {
        koushik: {
          username: "koushik",
          password: "password123",
          profile: {
            name: "Koushik",
            title: "Frontend Developer",
            bio: "I’m Koushik, a passionate Frontend Developer who loves crafting seamless digital experiences. My journey into tech started with curiosity and quickly grew into a commitment to building elegant, scalable, and impactful products.",
            philosophy: "My professional philosophy revolves around clean code, great design, and user-first experiences. I constantly explore modern frameworks and tools while staying rooted in timeless development principles.",
            interests: "Outside of coding, I enjoy learning emerging trends, solving UI/UX challenges, and collaborating on projects that make a difference.",
            headshot: "/Koushik pic.jpg",
            socials: {
              linkedin: "https://linkedin.com/in/koushik-v-a205a7259",
              github: "https://github.com/KoushikAK",
              twitter: "https://x.com/Koushik30002677",
              email: "koushikvishnuvajjula@gmail.com",
              phone: "+91-7382463372"
            }
          },
          skills: {
            Frontend: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "TailwindCSS"],
            Backend: ["Node.js", "Express.js"],
            Databases: ["MongoDB", "MySQL", "PostgreSQL"],
            Tools: ["Git", "Docker"]
          },
          projects: [
            {
              title: "Zephyr - AI App Builder",
              year: "2025",
              description: "An AI-powered application builder that transforms natural language prompts into functional, styled web applications with real-time preview and instant code generation.",
              tech: ["Next.js", "React", "Tailwind CSS", "AI / LLMs", "TypeScript"],
              images: [
                "https://placehold.co/500x500/4F46E5/FFFFFF?text=Zephyr+AI+Builder",
                "https://placehold.co/500x500/818CF8/FFFFFF?text=Generated+App+Preview"
              ],
              github: "https://github.com/KoushikAK/Zephyr-AI-App-Builder",
              demo: "https://zephyr-ai-app-builder.vercel.app/"
            },
            {
              title: "Spott - AI Event Organizer Platform",
              year: "2025",
              description: "An AI-powered event management platform enabling seamless event creation, real-time discovery, automated ticket registration, dynamic dashboards, and QR-based attendee check-ins.",
              tech: ["Next.js", "React", "Tailwind CSS", "Convex", "Clerk", "AI"],
              images: [
                "https://placehold.co/500x500/3B82F6/FFFFFF?text=Spott+Event+Platform",
                "https://placehold.co/500x500/60A5FA/FFFFFF?text=Attendee+Dashboard"
              ],
              github: "https://github.com/KoushikAK/AI-Powered-Event-Organizer-Platform",
              demo: "https://ai-powered-event-organizer-platform-tbq1-p6znh0mja.vercel.app/"
            },
            {
              title: "Pixxel - AI-Powered Image Editor",
              year: "2025",
              description: "An intuitive, web-based image editor leveraging AI for advanced features like generative fill, background removal, and smart resizing. Built with a modern tech stack to provide a seamless and powerful user experience.",
              tech: ["Next.js", "Tailwind CSS", "shadcn/ui", "Clerk", "Convex", "Fabric.js"],
              images: [
                "https://placehold.co/500x500/4F46E5/FFFFFF?text=Pixxel",
                "https://placehold.co/500x500/4F46E5/FFFFFF?text=AI+Editing+Tools"
              ],
              github: "https://github.com/KoushikAK/pixxel",
              demo: "#"
            },
            {
              title: "Creatr - Content Creation Platform",
              year: "2025",
              description: "A digital creator platform designed to streamline content workflows, manage creator assets, and enhance digital publishing through modern full-stack web technologies.",
              tech: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Node.js"],
              images: [
                "https://placehold.co/500x500/4F46E5/FFFFFF?text=Creatr+Platform",
                "https://placehold.co/500x500/818CF8/FFFFFF?text=Content+Editor"
              ],
              github: "https://github.com/KoushikAK/Creatr",
              demo: "#"
            },
            {
              title: "Klimate - Weather Dashboard",
              year: "2025",
              description: "A dynamic and responsive weather dashboard that provides real-time weather information and forecasts. Features include city search, geolocation, and favorite cities.",
              tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Shadcn UI", "Recharts"],
              images: [
                "https://placehold.co/500x500/3B82F6/FFFFFF?text=Weather+UI",
                "https://placehold.co/500x500/60A5FA/FFFFFF?text=Forecast+Charts"
              ],
              github: "https://github.com/KoushikAK/klimate",
              demo: "#"
            },
            {
              title: "Sensai - AI Career Assistant",
              year: "2025",
              description: "An AI-powered career assistant designed to help users navigate their professional journey. It provides tools for building optimized resumes, generating tailored cover letters, and preparing for interviews with mock quizzes.",
              tech: ["Next.js", "Tailwind CSS", "shadcn/ui", "Clerk", "Prisma", "PostgreSQL", "Google Generative AI (Gemini)"],
              images: [
                "https://placehold.co/500x500/4F46E5/FFFFFF?text=Gemini+Generated+Image",
                "https://placehold.co/500x500/818CF8/FFFFFF?text=AI+Dashboard"
              ],
              github: "https://github.com/KoushikAK/sensai---ai-career-assistant",
              demo: "#"
            },
            {
              title: "Blockchain for Crime Evidence Management",
              year: "2025",
              description: "A decentralized application to ensure the integrity and chain of custody for crime evidence using Ethereum smart contracts and IPFS for tamper-proof storage and tracking.",
              tech: ["Ethereum", "Solidity", "IPFS", "Flask", "Web3.py", "Truffle", "Ganache"],
              images: [
                "https://placehold.co/500x500/6366F1/FFFFFF?text=Blockchain",
                "https://placehold.co/500x500/818CF8/FFFFFF?text=Evidence+Ledger"
              ],
              github: "https://github.com/KoushikAK/Crime_evidence_management_using_BlockchainAndIPFS",
              demo: "#"
            },
            {
              title: "Mars - Secure User Management Web App",
              year: "2025",
              description: "Built a secure, full-stack web application for user registration, login, and profile management using a classic Java web stack, featuring SHA-256 password hashing and session management.",
              tech: ["Java Servlets", "JSP", "MySQL", "HTML", "CSS", "JavaScript"],
              images: [
                "https://placehold.co/500x500/F59E0B/FFFFFF?text=Secure+Auth",
                "https://placehold.co/500x500/FBBF24/FFFFFF?text=Java+Web+App"
              ],
              github: "https://github.com/KoushikAK",
              demo: "#"
            },
            {
              title: "Brain Tumor Detection using Deep Learning",
              year: "2024",
              description: "Engineered a web-based diagnostic tool using a CNN model to classify brain tumors from MRI scans. The platform features a React UI for image uploads and a Flask API for model inference.",
              tech: ["Python", "TensorFlow", "Keras", "ReactJS", "Flask", "HTML/CSS"],
              images: [
                "https://placehold.co/500x500/10B981/FFFFFF?text=AI+Model",
                "https://placehold.co/500x500/34D399/FFFFFF?text=Medical+Imaging+UI"
              ],
              github: "https://github.com/KoushikAK/Brain-tumor-detection-using-CNN",
              demo: "#"
            },
            {
              title: "Object Detection using AI",
              year: "2023",
              description: "An AI-based object detection application designed to identify and classify various objects within an image with high accuracy, utilizing advanced deep learning models for real-time detection.",
              tech: ["Python", "OpenCV", "NumPy", "Deep Learning"],
              images: [
                "https://placehold.co/500x500/FF6347/FFFFFF?text=Object+Detection",
                "https://placehold.co/500x500/FFA07A/FFFFFF?text=AI+Vision"
              ],
              github: "https://github.com/KoushikAK/object-detection-using-artificial-intelligence-main",
              demo: "#"
            }
          ],
          experience: [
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
          ],
          settings: {
            theme: "sleek-dark"
          },
          messages: []
        }
      }
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(seedData, null, 2), 'utf-8');
  }
}

// Perform initialization
initDb();

function readDb() {
  initDb();
  try {
    const content = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(content);
  } catch (err) {
    console.error("Error reading DB:", err);
    return { users: {} };
  }
}

function writeDb(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error("Error writing DB:", err);
    return false;
  }
}

export function getUserPortfolio(username) {
  const db = readDb();
  const lowerUser = username.toLowerCase();
  return db.users[lowerUser] || null;
}

export function saveUserPortfolio(username, data) {
  const db = readDb();
  const lowerUser = username.toLowerCase();
  if (db.users[lowerUser]) {
    db.users[lowerUser] = {
      ...db.users[lowerUser],
      profile: data.profile || db.users[lowerUser].profile,
      skills: data.skills || db.users[lowerUser].skills,
      projects: data.projects || db.users[lowerUser].projects,
      experience: data.experience || db.users[lowerUser].experience,
      settings: data.settings || db.users[lowerUser].settings,
      messages: data.messages || db.users[lowerUser].messages || []
    };
    return writeDb(db);
  }
  return false;
}

export function registerUser(username, password, name) {
  const db = readDb();
  const lowerUser = username.toLowerCase().trim();
  
  if (db.users[lowerUser]) {
    return { success: false, error: "Username is already taken" };
  }

  db.users[lowerUser] = {
    username: lowerUser,
    password: password,
    profile: {
      name: name,
      title: "Full Stack Developer",
      bio: "Welcome to my portfolio! I build amazing modern web applications.",
      philosophy: "Crafting quality software through clean patterns and solid architectures.",
      interests: "Passionate about user interfaces, backend systems, and innovative tech.",
      headshot: "https://placehold.co/350x350/334155/FFFFFF?text=" + encodeURIComponent(name),
      socials: {
        linkedin: "",
        github: "",
        twitter: "",
        email: "",
        phone: ""
      }
    },
    skills: {
      Frontend: ["HTML5", "CSS3", "JavaScript", "React"],
      Backend: ["Node.js"],
      Databases: ["MongoDB"],
      Tools: ["Git"]
    },
    projects: [],
    experience: [],
    settings: {
      theme: "sleek-dark"
    },
    messages: []
  };

  const saved = writeDb(db);
  return { success: saved, error: saved ? null : "Failed to write database file" };
}

export function authenticateUser(username, password) {
  const db = readDb();
  const lowerUser = username.toLowerCase().trim();
  const user = db.users[lowerUser];
  
  if (user && user.password === password) {
    return { success: true, user: { username: user.username, name: user.profile.name } };
  }
  return { success: false, error: "Invalid username or password" };
}

export function logContactMessage(username, messageData) {
  const db = readDb();
  const lowerUser = username.toLowerCase().trim();
  if (db.users[lowerUser]) {
    if (!db.users[lowerUser].messages) {
      db.users[lowerUser].messages = [];
    }
    db.users[lowerUser].messages.push({
      id: Date.now().toString(),
      name: messageData.name,
      email: messageData.email,
      message: messageData.message,
      timestamp: new Date().toISOString()
    });
    return writeDb(db);
  }
  return false;
}
