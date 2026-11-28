"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

const navItems = [
  { href: "/#home", id: "home", label: "Home" },
  { href: "/#projects", id: "projects", label: "Projects" },
  { href: "/#education", id: "education", label: "Education" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

function SiteLogo({
  compact = false,
  onClick,
}: {
  compact?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Abdu.dev home"
      className="group inline-flex shrink-0 items-center gap-2.5"
    >
      <span className="relative block h-10 w-10 overflow-hidden rounded-xl border border-primary/25 bg-[#06132d] shadow-lg shadow-primary/15 transition-transform group-hover:scale-105">
        <Image
          src="/landing/portfolio-site-logo.png"
          alt=""
          fill
          sizes="40px"
          priority
          className="object-cover object-right"
        />
      </span>
      <span
        className={`font-black tracking-tight ${
          compact ? "text-sm sm:text-base" : "text-lg sm:text-xl"
        }`}
      >
        Abdu<span className="text-primary">.dev</span>
      </span>
    </Link>
  );
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        const nearestSection = visibleSections.reduce<
          IntersectionObserverEntry | undefined
        >((nearest, entry) => {
          if (!nearest) return entry;
          return Math.abs(entry.boundingClientRect.top) <
            Math.abs(nearest.boundingClientRect.top)
            ? entry
            : nearest;
        }, undefined);

        if (nearestSection) {
          setActiveSection(nearestSection.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () =>
    setTheme(resolvedTheme === "dark" ? "light" : "dark");

  return (
    <div className="pointer-events-none fixed top-3 z-50 flex w-full justify-center px-3 sm:top-6 sm:px-4">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto w-full max-w-4xl rounded-full border border-border/50 bg-background/75 shadow-2xl backdrop-blur-xl"
      >
        <div className="px-4 sm:px-6 md:px-8">
          <div className="flex h-14 items-center justify-between md:h-16">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              className="shrink-0"
            >
              <SiteLogo onClick={() => setIsOpen(false)} />
            </motion.div>

            <div className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => {
                const sectionId = item.id;
                const isActive = activeSection === sectionId;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setActiveSection(sectionId)}
                    className={`relative rounded-full px-3 py-2 text-sm font-bold transition-colors lg:px-4 ${
                      isActive
                        ? "text-primary"
                        : "text-foreground/60 hover:text-foreground"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-item"
                        className="absolute inset-0 -z-10 rounded-full bg-primary/10"
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </Link>
                );
              })}

              <div className="mx-2 h-6 w-px bg-border/60" />
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                className="rounded-full p-2.5 text-foreground/70 transition-colors hover:bg-secondary/10 hover:text-foreground"
              >
                {resolvedTheme === "dark" ? (
                  <Sun size={18} />
                ) : (
                  <Moon size={18} />
                )}
              </button>
            </div>

            <div className="flex items-center gap-1 md:hidden">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                className="rounded-full p-2 text-foreground/70 transition-colors hover:bg-secondary/10"
              >
                {resolvedTheme === "dark" ? (
                  <Sun size={19} />
                ) : (
                  <Moon size={19} />
                )}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-label={
                  isOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                className="rounded-full p-2 text-foreground/80 transition-colors hover:bg-secondary/10"
              >
                {isOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="pointer-events-auto fixed inset-0 z-[55] bg-slate-950/60 backdrop-blur-[2px] md:hidden"
            />
            <motion.aside
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              className="pointer-events-auto fixed left-0 top-0 z-[60] flex h-dvh w-1/2 max-w-sm flex-col border-r border-border/60 bg-background shadow-2xl md:hidden"
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-border/50 px-3 sm:px-5">
                <SiteLogo compact onClick={() => setIsOpen(false)} />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-lg border border-border/60 p-1.5 text-foreground/60 transition-colors hover:bg-secondary/10 hover:text-foreground"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-2.5 py-5 sm:px-4">
                <p className="mb-3 px-1 text-[10px] font-bold uppercase tracking-[0.18em] text-foreground/40 sm:text-xs">
                  Navigate
                </p>
                <div className="space-y-2">
                  {navItems.map((item) => {
                    const sectionId = item.id;
                    const isActive = activeSection === sectionId;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        onClick={() => {
                          setActiveSection(sectionId);
                          setIsOpen(false);
                        }}
                        className={`flex min-h-11 items-center justify-between gap-1 rounded-xl border px-2.5 py-2.5 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
                          isActive
                            ? "border-primary/30 bg-primary/10 text-primary"
                            : "border-border/50 bg-card/35 text-foreground/70 hover:border-primary/25 hover:bg-primary/5 hover:text-foreground"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight
                          size={15}
                          className={
                            isActive ? "text-primary" : "text-foreground/30"
                          }
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="shrink-0 border-t border-border/50 p-3 sm:p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-foreground/35 sm:text-xs">
                  Portfolio navigation
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
