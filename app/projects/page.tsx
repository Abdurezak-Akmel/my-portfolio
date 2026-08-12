"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ExternalLink,
  Github,
  Sparkles,
  Layout,
  ArrowRight,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { AnimatedBackground } from "@/components/animated-background";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Footer } from "@/components/footer";

const projects = [
  {
    id: 1,
    title: "Tutorial Management System (LMS)",
    category: "Full-Stack / EdTech",
    description:
      "A comprehensive e-learning ecosystem featuring a refined Role-Based Access Control (RBAC) system. Empowers educators to manage both free and premium content with sub-millisecond route protection.",
    technologies: ["React", "Node.js", "PostgreSQL", "Express", "Tailwind"],
    image: "/Hanesha_Tech_Hero.png",
    github:
      "https://github.com/Abdurezak-Akmel/learning-management-system-frontend.git",
    live: "https://habeshasoftwaretech.com/",
    featured: true,
  },
  {
    id: 2,
    title: "The Note Store App",
    category: "Architecture / Design",
    description:
      "A pedagogical platform designed to teach software architecture and design for my students. Implements clean code principles and easy state management across heterogeneous services.",
    technologies: ["React", "Supabase", "PostgreSQL", "Render", "Vercel"],
    image: "/The_Note_Store_Website.png",
    github:
      "https://github.com/Abdurezak-Akmel/The-Note-Store-App-Frontend.git",
    live: "https://the-note-store-app-frontend.vercel.app/",
    featured: false,
  },
  {
    id: 3,
    title: "Personal Portfolio",
    category: "UI/UX / Animation",
    description:
      "A highly interactive portfolio showcasing software development skills, agentic AI capabilities, completed projects and educational background. Built with a focus on micro-interactions and smooth cinematic transitions.",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "Lucide"],
    image: "/Portfolio_Website.png",
    github: "https://github.com/Abdurezak-Akmel/my-portfolio.git",
    live: "#",
    featured: true,
  },
];

const projects_2 = [
  {
    id: 1,
    title: "BYD Official Website (Cloned)",
    category: "Frontend / Static",
    description:
      "A cloned version of the official BYD website, built to demonstrate proficiency in frontend development and responsive design. Focuses on replicating the original site's layout, animations, and user experience.",
    technologies: ["React", "Vite"],
    image: "/byd_home_page.png",
    github:
      "https://github.com/Abdurezak-Akmel/cloned-byd-project-frontend.git",
    live: "https://cloned-byd-project-frontend.vercel.app/",
    featured: true,
  },
];

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navigation />

      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4 border border-primary/20">
                <Layout className="w-3 h-3" />
                <span>My Portfolio</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent italic">
                Engineering{" "}
                <span className="text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text">
                  Solutions.
                </span>
              </h1>
              <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
                A selection of architectural wonders and digital products that
                bridge the gap between complex logic and beautiful interfaces.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project, index) => (
              <ScrollReveal key={project.id} delay={index * 0.1}>
                <div className="group relative flex flex-col h-full rounded-[2.5rem] bg-card/30 backdrop-blur-md border border-border/50 overflow-hidden hover:border-primary/40 transition-all duration-500 shadow-xl shadow-black/5 hover:-translate-y-2">
                  {/* Floating Action Bar */}
                  <div className="absolute top-6 right-6 z-20 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-md border border-border shadow-lg flex items-center justify-center text-foreground/70 hover:text-primary transition-colors"
                    >
                      <Github size={18} />
                    </motion.a>
                    <motion.a
                      href={project.live}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-md border border-border shadow-lg flex items-center justify-center text-foreground/70 hover:text-primary transition-colors"
                    >
                      <ExternalLink size={18} />
                    </motion.a>
                  </div>

                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden">
                    {/* Badge */}
                    {project.featured && (
                      <div className="absolute top-6 left-6 z-20 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-md border border-primary/50 text-primary text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 shadow-xl">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-10" />

                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Content Area */}
                  <div className="p-8 pt-4 flex flex-col flex-grow relative">
                    <div className="mb-4">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/80 mb-1 block">
                        {project.category}
                      </span>
                      <h3 className="text-2xl font-black tracking-tight group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-foreground/70 text-sm leading-relaxed mb-8 flex-grow">
                      {project.description}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 mb-8 lowercase font-mono">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-0.5 text-[11px] rounded-full bg-muted/50 border border-border/50 text-foreground/60 transition-all group-hover:border-primary/20 group-hover:text-primary/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Bottom CTA Button */}
                    <motion.a
                      href={project.live}
                      whileHover={{ gap: 12 }}
                      className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-primary group/link"
                    >
                      Explore Project
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover/link:translate-x-1"
                      />
                    </motion.a>
                  </div>

                  {/* Decorative Border Element */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-28 mb-10 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-5 border border-primary/20">
                <Sparkles className="w-3 h-3" />
                <span>Small Practice Projects</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
                Small Practice
                <span className="text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text italic">
                  {" "}
                  Projects
                </span>
              </h2>
              <p className="text-foreground/60 max-w-2xl mx-auto leading-relaxed">
                A collection of focused concepts and UI experiments built to
                sharpen interaction design, frontend craft, and product
                thinking.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects_2.map((project, index) => (
              <ScrollReveal key={project.id} delay={index * 0.08}>
                <div className="group relative flex h-full rounded-[2rem] border border-border/60 bg-gradient-to-br from-card/40 via-card/25 to-primary/5 backdrop-blur-md overflow-hidden shadow-[0_30px_80px_-30px_rgba(59,130,246,0.35)] transition-all duration-500 hover:border-primary/40 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.16),_transparent_38%),radial-gradient(circle_at_bottom_left,_rgba(20,184,166,0.12),_transparent_36%)]" />

                  <div className="relative z-10 flex flex-col w-full p-6 md:p-7">
                    <div className="flex items-center justify-between mb-5">
                      <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                        {project.category}
                      </span>
                      <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40">
                        <span className="inline-block w-2 h-2 rounded-full bg-accent" />
                        Practice
                      </div>
                    </div>

                    <div className="relative h-52 md:h-64 overflow-hidden rounded-2xl border border-border/60 mb-5">
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent z-10" />
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <h3 className="text-2xl font-black tracking-tight mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-foreground/70 text-sm leading-relaxed mb-6 flex-grow">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6 lowercase font-mono">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 text-[10px] rounded-full bg-muted/60 border border-border/50 text-foreground/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 mt-auto">
                      <motion.a
                        href={project.github}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:border-primary/30 hover:text-primary"
                      >
                        <Github size={14} />
                        Code
                      </motion.a>

                      <motion.a
                        href={project.live}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-primary/20"
                      >
                        Preview
                        <ExternalLink size={14} />
                      </motion.a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Bottom Banner */}
          <ScrollReveal>
            <div className="mt-32 p-12 rounded-[3.5rem] bg-gradient-to-br from-primary/10 via-accent/5 to-transparent border border-primary/20 relative overflow-hidden group">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[80px] group-hover:scale-125 transition-transform duration-1000" />

              <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
                    Have a{" "}
                    <span className="text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text italic">
                      Vision
                    </span>
                    ?
                  </h3>
                  <p className="text-foreground/60 leading-relaxed max-w-md">
                    I'm always open to discussing high-impact projects or
                    revolutionary ideas. Let's build the future together.
                  </p>
                </div>
                <div className="flex md:justify-end">
                  <Link
                    href="/contact"
                    className="px-10 py-5 rounded-2xl bg-foreground text-background font-black uppercase tracking-[0.2em] text-sm hover:scale-105 active:scale-95 transition-all shadow-2xl hover:shadow-primary/20"
                  >
                    Start a Project
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
