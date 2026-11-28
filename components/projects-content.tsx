"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  ExternalLink,
  Github,
  Layout,
  Sparkles,
  Workflow,
} from "lucide-react";

type Project = {
  name: string;
  category: string;
  company: string;
  role: string;
  timeline: string;
  description: string;
  features: { title: string; description: string }[];
  stack: { category: string; tools: string[] }[];
  images: string[];
  imageAlt: string;
  github: string;
  live: string;
};

const projects: Project[] = [
  {
    name: "Xenon",
    category: "Full-stack · School management",
    company: "Xenon product team · mock",
    role: "Full-stack engineer",
    timeline: "Replace with project dates",
    description:
      "A school management system with connected academic, family, finance, and library workspaces.",
    features: [
      {
        title: "Role-specific dashboards",
        description: "Purpose-built views for each school role.",
      },
      {
        title: "Academic workflows",
        description: "Manage classes, schedules, assignments, and attendance.",
      },
      {
        title: "Branch and platform operations",
        description: "Support branch operations and platform oversight.",
      },
      {
        title: "Finance and library",
        description: "Coordinate school payments and library collections.",
      },
    ],
    stack: [
      { category: "Frontend", tools: ["React", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", tools: ["Node.js", "REST API"] },
      { category: "Data", tools: ["PostgreSQL"] },
    ],
    images: [
      "/projects/xenon/xenon-hero.png",
      "/projects/xenon/superadmin-dashboard.png",
      "/projects/xenon/branch-admin-dashboard.png",
      "/projects/xenon/teacher-dashboard.png",
      "/projects/xenon/student-dashboard.png",
      "/projects/xenon/parent-dashboard.png",
      "/projects/xenon/cashier-dashboard.png",
      "/projects/xenon/librarian-dashboard.png",
    ],
    imageAlt: "Xenon school management system",
    github: "",
    live: "",
  },
  {
    name: "Befrekot",
    category: "Education · Learning portal",
    company: "Befrekot Learning Center · mock",
    role: "Product designer & full-stack developer",
    timeline: "Replace with project dates",
    description:
      "A role-based learning portal for courses, student progress, and classroom updates.",
    features: [
      {
        title: "Course discovery",
        description: "Browse courses and find the next learning step.",
      },
      {
        title: "Learner dashboard",
        description: "Track lesson progress and upcoming work.",
      },
      {
        title: "Instructor workspace",
        description: "Publish course materials and learner updates.",
      },
    ],
    stack: [
      {
        category: "Frontend",
        tools: ["Next.js", "TypeScript", "Tailwind CSS"],
      },
      { category: "Backend", tools: ["Node.js", "REST API"] },
      { category: "Data & hosting", tools: ["PostgreSQL", "Vercel"] },
    ],
    images: ["/projects/befrekot/befrekot-landing-hero.png"],
    imageAlt: "",
    github: "",
    live: "",
  },
  {
    name: "HabeshaTech",
    category: "Full-stack · E-learning",
    company: "HabeshaTech",
    role: "Founder & full-stack developer · sample",
    timeline: "Feb 2026 – Present",
    description:
      "An online school for structured web-development courses, guided lessons, and hands-on projects.",
    features: [
      {
        title: "Structured course paths",
        description: "Progress from core concepts to practical projects.",
      },
      {
        title: "Free and premium content",
        description: "Offer introductory and premium learning content.",
      },
      {
        title: "Protected learning areas",
        description: "Protect course tools and members-only content.",
      },
    ],
    stack: [
      { category: "Frontend", tools: ["React", "Tailwind CSS"] },
      { category: "Backend", tools: ["Node.js", "Express"] },
      { category: "Data & hosting", tools: ["PostgreSQL", "Vercel", "Render"] },
    ],
    images: ["/projects/habesha/Hanesha_Tech_Hero.png"],
    imageAlt: "HabeshaTech e-learning platform landing page",
    github:
      "https://github.com/Abdurezak-Akmel/learning-management-system-frontend.git",
    live: "https://habeshasoftwaretech.com/",
  },
  {
    name: "Note Store",
    category: "Full-stack · Productivity",
    company: "Independent product · sample",
    role: "Product designer & full-stack developer · sample",
    timeline: "Personal project · update dates",
    description:
      "A focused workspace for capturing notes, organizing tasks, and collecting ideas.",
    features: [
      {
        title: "Quick note capture",
        description: "Capture and organize notes in one place.",
      },
      {
        title: "Tasks and ideas",
        description: "Keep ideas and to-dos close to your notes.",
      },
      {
        title: "Focused workspace",
        description: "A clean interface keeps attention on your work.",
      },
    ],
    stack: [
      { category: "Frontend", tools: ["React"] },
      { category: "Backend & data", tools: ["Supabase", "PostgreSQL"] },
      { category: "Hosting", tools: ["Vercel"] },
    ],
    images: ["/projects/note-store/the-note-store-hero.png"],
    imageAlt: "Note Store app landing page",
    github:
      "https://github.com/Abdurezak-Akmel/The-Note-Store-App-Frontend.git",
    live: "https://the-note-store-app-frontend.vercel.app/",
  },
];

function ProjectVisual({
  images,
  imageAlt,
  projectName,
  priority,
}: {
  images: string[];
  imageAlt: string;
  projectName: string;
  priority: boolean;
}) {
  const [activeImage, setActiveImage] = useState(0);
  const visualRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(visualRef, { amount: 0.3 });

  useEffect(() => {
    if (images.length < 2 || !isInView) return;

    const intervalId = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % images.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [images.length, isInView]);

  if (images.length === 0) {
    return (
      <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden bg-[#09172b]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]" />
        <div className="absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-primary/20 blur-[100px]" />
        <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-accent/20 blur-[120px]" />
        <div className="relative flex flex-col items-center gap-6 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/10 bg-white/5 text-primary shadow-2xl shadow-primary/20 backdrop-blur-xl">
            <Layout size={42} strokeWidth={1.4} />
          </div>
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-primary">
              Project preview
            </p>
            <p className="text-sm text-white/55">Images will be added soon</p>
          </div>
        </div>
        <div className="absolute bottom-8 left-8 font-mono text-xs tracking-widest text-white/30">
          CASE STUDY / 01
        </div>
      </div>
    );
  }

  return (
    <div
      ref={visualRef}
      className="relative aspect-video w-full overflow-hidden bg-[#07111f]"
      style={{ perspective: "1400px" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(28,91,144,0.2),transparent_65%)]" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={images[activeImage]}
          initial={{ rotateY: 90, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ rotateY: -90, opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
          style={{
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
        >
          <Image
            src={images[activeImage]}
            alt={`${imageAlt}${images.length > 1 ? ` - screenshot ${activeImage + 1}` : ""}`}
            fill
            priority={priority && activeImage === 0}
            sizes="100vw"
            className="object-contain"
          />
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/50 to-transparent" />
      <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/75 backdrop-blur-md sm:left-8 sm:top-8">
        <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
        {projectName}
        {images.length > 1 && (
          <span className="ml-1 font-mono text-white/45">
            {String(activeImage + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-full border border-white/10 bg-black/55 px-3 py-2.5 backdrop-blur-md sm:bottom-8">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`Show ${projectName} screenshot ${index + 1}`}
              aria-current={activeImage === index}
              className={`h-2 rounded-full transition-all ${
                activeImage === index
                  ? "w-6 bg-primary"
                  : "w-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function DetailCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: typeof Building2;
}) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card/35 p-4 backdrop-blur-md sm:p-5">
      <div className="mb-3 flex items-center gap-2 text-primary">
        <Icon size={17} />
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-foreground/50">
          {label}
        </span>
      </div>
      <p className="text-base font-semibold leading-relaxed text-foreground/90">
        {value}
      </p>
    </div>
  );
}

export function ProjectsContent() {
  return (
    <>
      <header
        id="projects"
        className="relative scroll-mt-24 px-4 pb-10 pt-32 sm:px-8 md:pb-14"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-primary">
            <Sparkles size={14} />
            Selected work
          </p>
          <h1 className="max-w-3xl text-4xl font-black tracking-[-0.05em] sm:text-6xl">
            Projects, from{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              idea to interface.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-foreground/60 sm:text-base sm:leading-7">
            Explore the product screens first, then scroll through each
            project&apos;s editable case-study details.
          </p>
        </div>
      </header>

      <div className="relative">
        {projects.map((project, index) => (
          <section
            key={project.name}
            id={`project-${index + 1}`}
            className="relative border-t border-border/40 py-10 sm:py-14 md:py-20"
          >
            <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
              <div className="overflow-hidden rounded-[1.5rem] border border-border/60 bg-card/25 shadow-2xl shadow-black/10 sm:rounded-[2rem]">
                <ProjectVisual
                  images={project.images}
                  imageAlt={project.imageAlt}
                  projectName={project.name}
                  priority={index === 0}
                />

                <div className="border-t border-border/50 bg-background/75 px-5 py-8 backdrop-blur-xl sm:px-8 sm:py-10 lg:px-14 lg:py-14">
                  <article className="mx-auto max-w-6xl">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                        <Sparkles size={13} />
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-foreground/40">
                        PROJECT {String(index + 1).padStart(2, "0")}{" "}
                        <span className="px-1 text-primary/70">/</span>{" "}
                        {String(projects.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="mb-9 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
                      <div>
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-foreground/45">
                          Editable sample case study
                        </p>
                        <h2 className="text-4xl font-black tracking-[-0.06em] sm:text-6xl lg:text-7xl">
                          {project.name}
                          <span className="text-primary">.</span>
                        </h2>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-foreground/75 sm:text-xl">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3 lg:justify-end">
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-bold text-primary-foreground shadow-lg shadow-primary/15 transition-all hover:-translate-y-0.5 hover:shadow-primary/25"
                          >
                            Live project
                            <ExternalLink size={14} />
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/50 px-5 py-3 text-xs font-bold transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                          >
                            <Github size={14} />
                            Source code
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      <DetailCard
                        label="Company / client"
                        value={project.company}
                        icon={Building2}
                      />
                      <DetailCard
                        label="My role"
                        value={project.role}
                        icon={Workflow}
                      />
                      <DetailCard
                        label="Timeline"
                        value={project.timeline}
                        icon={CalendarDays}
                      />
                    </div>

                    <div className="mb-10">
                      <div className="mb-5 flex items-center gap-3">
                        <h3 className="text-sm font-bold uppercase tracking-[0.16em]">
                          Selected features
                        </h3>
                        <div className="h-px flex-1 bg-border/60" />
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {project.features.map((feature, featureIndex) => (
                          <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{
                              duration: 0.35,
                              delay: featureIndex * 0.06,
                            }}
                            className="rounded-2xl border border-border/45 bg-card/35 p-5 transition-colors hover:border-primary/25"
                          >
                            <span className="mb-4 flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                              <Check size={15} strokeWidth={2.5} />
                            </span>
                            <h4 className="mb-2 text-base font-bold">
                              {feature.title}
                            </h4>
                            <p className="text-sm leading-6 text-foreground/65">
                              {feature.description}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-8">
                      <div className="mb-5 flex items-center gap-3">
                        <h3 className="text-sm font-bold uppercase tracking-[0.16em]">
                          Technology
                        </h3>
                        <div className="h-px flex-1 bg-border/60" />
                      </div>
                      <div className="grid gap-3 md:grid-cols-3">
                        {project.stack.map((group) => (
                          <div
                            key={group.category}
                            className="rounded-2xl border border-border/45 bg-background/35 p-4 sm:p-5"
                          >
                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-foreground/50">
                              {group.category}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {group.tools.map((tool) => (
                                <span
                                  key={tool}
                                  className="rounded-lg border border-border/60 bg-muted/40 px-3 py-1.5 font-mono text-xs text-foreground/70"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between border-t border-border/50 pt-5">
                      {index < projects.length - 1 ? (
                        <a
                          href={`#project-${index + 2}`}
                          className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.17em] text-foreground/45 transition-colors hover:text-primary"
                        >
                          Next project
                          <ArrowDown
                            size={13}
                            className="transition-transform group-hover:translate-y-0.5"
                          />
                          <span className="sr-only">
                            : {projects[index + 1].name}
                          </span>
                        </a>
                      ) : (
                        <Link
                          href="/contact"
                          className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.17em] text-foreground/45 transition-colors hover:text-primary"
                        >
                          Start a conversation
                          <ArrowRight
                            size={13}
                            className="transition-transform group-hover:translate-x-0.5"
                          />
                        </Link>
                      )}
                      <span className="inline-flex items-center gap-1 text-[10px] text-foreground/35">
                        Case study
                        <ArrowUpRight size={12} />
                      </span>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

    </>
  );
}
