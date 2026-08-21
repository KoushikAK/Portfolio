# Portfolify 🚀 - Developer Portfolio Builder SaaS

Portfolify is a premium, self-contained Next.js SaaS platform that lets developers design, manage, and host their public portfolios in seconds. 

Featuring interactive scroll timelines, responsive dialog layouts, direct recruiter inbox routing, and multiple handcrafted visual themes, users can set up a professional public profile URL (e.g., `portfolify.dev/[username]`) with zero configuration.

---

## ✨ Features

- **SaaS Marketing Landing Page:** A premium marketing page built with high-quality dark styling, interactive pricing, feature matrices, and FAQ lists.
- **Dynamic Timeline Builder:** A gorgeous scroll-triggered project timeline that lists milestones and details dynamically.
- **Visual Theme Customizer:** One-click toggling between **Sleek Space Dark**, **Cyberpunk Neon Grid**, **Warm Amber Glow**, and **Royal Indigo Waves**.
- **Interactive Control Panel Dashboard:** Add/Edit/Delete profile records, project showpieces, technology badges, and career experience histories.
- **Simulated Auth Layer:** Fast, clean authentication endpoints (`/login` & `/register`) to configure custom public profiles.
- **Integrated Inbox:** A direct message dashboard panel collecting recruiter submissions from the public profile contact forms.
- **Lenis Smooth Scroll:** Global, high-fidelity smooth wheel scrolling with lerping and duration parameters.
- **GSAP Animations:** Premium animation entries and ScrollTriggers for high-end web styling.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Styling:** Tailwind CSS v4, Vanilla CSS
- **Animations & Scrolling:** GSAP, `@gsap/react`, Lenis
- **UI Components:** Shadcn/ui primitives, Radix, Lucide React
- **Database:** Local file-based JSON storage (`data/db.json`)
- **Package Manager:** pnpm

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Run the Development Server
```bash
pnpm run dev
```

### 3. Build for Production
```bash
pnpm run build
```

---

## 📁 Project Architecture & Data Scheme

Portfolify uses a self-contained filesystem-based storage (`data/db.json`) managed by a secure controller layer at `lib/db.js`.

### User Schema:
```json
{
  "username": "koushik",
  "password": "password123",
  "profile": {
    "name": "Koushik",
    "title": "Frontend Developer",
    "bio": "...",
    "socials": {
      "github": "...",
      "linkedin": "..."
    }
  },
  "skills": {
    "Frontend": ["HTML5", "React"]
  },
  "projects": [],
  "experience": [],
  "settings": {
    "theme": "sleek-dark"
  },
  "messages": []
}
```
*Note: Default portfolio details are automatically seeded for the demo user `koushik` during database initialization.*
