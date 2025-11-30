import { About } from "@/components/About";
import { TerminalContact } from "@/components/TerminalContact";

import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { TechStack } from "@/components/TechStack";
import { Blog } from "@/components/Blog";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      <main>
        <Hero />
        <TechStack />
        <About />
        <Projects />
        <Blog />
        <TerminalContact />
      </main>
      
      {/* Global Footer */}
      <footer className="py-6 border-t border-border bg-background text-center">
        <p className="font-mono text-xs text-muted-foreground">
          SYSTEM STATUS: STABLE | © {new Date().getFullYear()} MANUS.AI
        </p>
      </footer>
    </div>
  );
}
