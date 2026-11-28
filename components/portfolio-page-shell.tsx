import type { ReactNode } from "react";
import { AnimatedBackground } from "@/components/animated-background";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";

export function PortfolioPageShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navigation />
      {children}
      <Footer />
    </main>
  );
}
