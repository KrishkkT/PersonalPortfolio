# 🚀 Personal Portfolio Website

A premium, highly-interactive developer portfolio showcasing the intersection of **Cybersecurity**, **Cloud Engineering**, and **Full-Stack Web Development**. Built with modern technologies like **Next.js 14**, **TypeScript**, **Tailwind CSS**, and interactive animations powered by **GSAP**, **Framer Motion**, and **Three.js**.

This repository is a **frontend-only release** of the portfolio, featuring fully-configured interactive pages and decoupled static mock data for easy setup and local development without requiring any external database credentials.

---

## ✨ Features

- **Immersive 3D Visuals**: Dynamic 3D interactive background elements built with Three.js (React Three Fiber).
- **Advanced Animations**: Fluid, timeline-based scroll triggers powered by GSAP & ScrollTrigger, combined with lightweight hover micro-interactions via Framer Motion.
- **Modern Layouts**: Bento-grid style alignment, custom glassmorphism components, and smooth page transitions.
- **Decoupled Data Architecture**: Mock data layers that represent the complete architecture and interfaces of the production database version.
- **Fully Responsive**: Highly optimized styling with custom HSL dark mode, adapting beautifully to desktop, tablet, and mobile screens.
- **SEO & Performance Optimized**: Embedded JSON-LD schema metadata, custom robots.ts, sitemap.ts, and lightweight assets for fast page loading.

---

## 🛠️ Technical Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **3D Graphics**: [Three.js](https://threejs.org/) & [React Three Fiber](https://r3f.docs.pmnd.rs/)
- **Animations**: [GSAP](https://gsap.com/) & [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📂 Project Structure

```bash
├── app/                  # Next.js App Router (Pages & Layouts)
│   ├── about/            # About page route
│   ├── blog/             # Blog list & single-article pages
│   ├── certificates/     # Professional certifications showcase
│   ├── contact/          # Interactive contact form
│   ├── experience/       # Journey / Career timeline
│   ├── projects/         # Full-featured projects list
│   └── skills/           # Technical arsenal details
├── components/           # Reusable UI & Section components
│   ├── ui/               # Base design system components (buttons, cards, etc.)
│   └── (Sections)/       # Interactive page section files
├── hooks/                # Custom React hooks (scroll tracking, media queries)
├── lib/                  # Decoupled mock stores and animation utilities
├── public/               # Optimized assets (fonts, images, icons)
├── styles/               # Global typography and theme configurations
└── types/                # Strict TypeScript interfaces
```

---

## 🚀 Getting Started

Follow these steps to run the portfolio locally on your machine.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18.x or later) installed.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/KrishkkT/Personal-Portfolio.git
   cd Personal-Portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to explore the portfolio!

---

## 🔒 Security & Decoupling Details

This version has been purposefully decoupled from the live backend services:
- **Zero Configuration**: No `.env` or API credentials are required to build or run the site.
- **Local Data Stores**: Database queries are cleanly routed to local JS/TS arrays inside the `lib/` directory, allowing developers to see the exact structure and schemas of the production system.
- **Admin Isolation**: The secure administrative dashboard routes (`/kjt-golb`) and write APIs have been omitted for public safety and repository simplicity.
