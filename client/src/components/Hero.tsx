import { GlitchText } from "@/components/GlitchText";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowDown, Terminal } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/hero-bg.png')" }}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      <div className="container relative z-10 flex flex-col items-start justify-center gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-primary font-mono text-sm tracking-widest uppercase"
        >
          <Terminal className="w-4 h-4" />
          <span>System Online</span>
        </motion.div>

        <div className="space-y-2">
          <GlitchText 
            text="Ryan Choi" 
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-foreground block" 
          />
          <GlitchText 
            text="Senior Software Engineer" 
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary block mt-2" 
          />
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="max-w-xl text-lg md:text-xl text-muted-foreground font-mono leading-relaxed"
        >
          Specializing in scalable architecture, immersive frontends, and high-performance systems. Building the digital future, one line of code at a time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mt-4"
        >
          <Button 
            size="lg" 
            onClick={() => document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono uppercase tracking-wider rounded-none border-2 border-transparent hover:border-primary hover:bg-transparent hover:text-primary transition-all duration-300"
          >
            Initialize Protocol
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-mono uppercase tracking-wider rounded-none border-2 border-muted-foreground/50 hover:border-secondary hover:text-secondary hover:bg-secondary/10 transition-all duration-300"
          >
            View Deployments
          </Button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground"
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}
