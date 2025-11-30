import { motion } from "framer-motion";
import { Code, Coffee, Cpu, Globe } from "lucide-react";

export function About() {
  const stats = [
    { label: "Years Experience", value: "08", icon: Code },
    { label: "Projects Deployed", value: "42", icon: Globe },
    { label: "Systems Scaled", value: "15", icon: Cpu },
    { label: "Coffee Consumed", value: "∞", icon: Coffee },
  ];

  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
        
        {/* Image Side */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500" />
          <div className="relative aspect-square overflow-hidden border-2 border-primary/50 bg-card">
            <img 
              src="/assets/avatar-placeholder.png" 
              alt="Ryan Choi - Senior Software Engineer" 
              className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
            />
            
            {/* HUD Overlay Elements */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />
            
            <div className="absolute bottom-4 left-4 font-mono text-xs text-primary bg-black/50 px-2 py-1 backdrop-blur-sm">
              STATUS: ONLINE
            </div>
          </div>
        </motion.div>

        {/* Content Side */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold uppercase">
              About <span className="text-primary">Ryan Choi</span>
            </h2>
            <div className="h-1 w-20 bg-secondary" />
            <p className="text-lg text-muted-foreground leading-relaxed font-mono">
              &gt; Initiating bio_sequence...<br/><br/>
              I am Ryan Choi, a Senior Software Engineer dedicated to crafting robust, scalable systems and immersive digital experiences. With over 8 years of industry experience, I combine architectural precision with creative problem-solving to deliver high-performance solutions. I don't just write code; I engineer the future.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="border border-border bg-card/50 p-4 hover:border-primary/50 transition-colors group">
                <div className="flex items-center gap-3 mb-2">
                  <stat.icon className="w-5 h-5 text-secondary group-hover:text-primary transition-colors" />
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                </div>
                <div className="font-display text-3xl font-bold text-foreground">{stat.value}</div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
