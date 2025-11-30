import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { Link, useRoute } from "wouter";

// Mock data - in a real app this would come from a CMS or API
const projects = {
  "01": {
    title: "Project: NEBULA",
    subtitle: "Real-time High Frequency Trading Visualization",
    description: "Nebula is a high-performance visualization engine designed to process and render millions of market events per second. Built for institutional traders who need sub-millisecond latency updates.",
    challenge: "The primary challenge was rendering 1M+ data points without blocking the main thread while maintaining a steady 60fps. Traditional DOM manipulation was too slow.",
    solution: "I utilized WebGL for hardware-accelerated rendering and WebWorkers to offload data processing. A custom binary protocol was developed to minimize payload size over WebSockets.",
    tech: ["Rust", "WebAssembly", "WebGL", "React", "WebSockets"],
    stats: [
      { label: "Latency", value: "< 1ms" },
      { label: "Throughput", value: "1M/sec" },
      { label: "Uptime", value: "99.99%" }
    ]
  },
  "02": {
    title: "Project: AETHER",
    subtitle: "Zero-Knowledge Identity Protocol",
    description: "Aether allows users to prove their identity without revealing sensitive personal data. It bridges the gap between Web2 compliance and Web3 privacy.",
    challenge: "Implementing complex ZK-SNARK circuits in a browser environment was computationally expensive and resulted in poor UX due to long proof generation times.",
    solution: "Optimized the circuit constraints and implemented a multi-threaded WASM prover. Reduced proof generation time from 30s to 2s on average consumer hardware.",
    tech: ["Solidity", "Circom", "Next.js", "WASM", "Ethereum"],
    stats: [
      { label: "Gas Saved", value: "40%" },
      { label: "Proof Time", value: "~2s" },
      { label: "Users", value: "10k+" }
    ]
  },
  "03": {
    title: "Project: VORTEX",
    subtitle: "AI-Powered Static Analysis",
    description: "Vortex integrates into the IDE to predict potential runtime errors before code is even executed. It uses a transformer model trained on millions of open-source repos.",
    challenge: "Running a large language model locally within VS Code without consuming excessive RAM or CPU resources.",
    solution: "Quantized the model to 4-bit precision and implemented a custom inference engine in ONNX Runtime. Achieved near-instant predictions with minimal resource footprint.",
    tech: ["Python", "PyTorch", "TypeScript", "VS Code API", "ONNX"],
    stats: [
      { label: "Accuracy", value: "94%" },
      { label: "Inference", value: "50ms" },
      { label: "Installs", value: "50k+" }
    ]
  },
  "04": {
    title: "Project: SYNTH",
    subtitle: "Modular Web Audio Synthesizer",
    description: "A fully functional modular synthesizer running in the browser. Users can patch cables between modules to create complex soundscapes.",
    challenge: "Audio glitching and latency issues when the garbage collector ran or when the main thread was busy.",
    solution: "Moved the entire audio graph processing to an AudioWorklet. Implemented a lock-free ring buffer for communication between the UI and the audio thread.",
    tech: ["WebAudio API", "C++", "WASM", "Vue.js"],
    stats: [
      { label: "Modules", value: "24" },
      { label: "Latency", value: "Low" },
      { label: "Voices", value: "Poly" }
    ]
  }
};

export default function ProjectDetail() {
  const [match, params] = useRoute("/project/:id");
  const project = params?.id ? projects[params.id as keyof typeof projects] : null;

  if (!project) return <div>Project not found</div>;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-background/80 backdrop-blur-md border-b border-border">
        <Link href="/">
          <Button variant="ghost" className="font-mono uppercase gap-2 hover:text-primary hover:bg-primary/10">
            <ArrowLeft className="w-4 h-4" /> Return to Base
          </Button>
        </Link>
        <div className="font-mono text-xs text-muted-foreground">
          SECURE_ARCHIVE_ID: {params?.id}
        </div>
      </nav>

      <main className="pt-32 pb-24 container max-w-4xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 space-y-6"
        >
          <div className="flex items-center gap-4 text-primary font-mono text-sm uppercase tracking-widest">
            <div className="h-px w-8 bg-primary" />
            Case Study
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold uppercase leading-none">
            {project.title}
          </h1>
          <p className="text-2xl md:text-3xl text-muted-foreground font-display">
            {project.subtitle}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-4 mb-16 border-y border-border py-8"
        >
          {project.stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-12"
          >
            <section className="space-y-4">
              <h3 className="text-xl font-mono font-bold text-primary uppercase flex items-center gap-2">
                <span className="text-secondary">&gt;</span> Mission Brief
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed font-mono">
                {project.description}
              </p>
            </section>

            <section className="space-y-4">
              <h3 className="text-xl font-mono font-bold text-primary uppercase flex items-center gap-2">
                <span className="text-secondary">&gt;</span> The Challenge
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed font-mono">
                {project.challenge}
              </p>
            </section>

            <section className="space-y-4">
              <h3 className="text-xl font-mono font-bold text-primary uppercase flex items-center gap-2">
                <span className="text-secondary">&gt;</span> The Solution
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed font-mono">
                {project.solution}
              </p>
            </section>
          </motion.div>

          {/* Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-8"
          >
            <div className="p-6 border border-border bg-card/30 backdrop-blur-sm">
              <h4 className="font-mono text-sm text-muted-foreground uppercase mb-4">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="px-2 py-1 bg-secondary/10 text-secondary border border-secondary/20 font-mono text-xs uppercase">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <Button className="w-full font-mono uppercase gap-2" size="lg">
                <ExternalLink className="w-4 h-4" /> Live Demo
              </Button>
              <Button variant="outline" className="w-full font-mono uppercase gap-2" size="lg">
                <Github className="w-4 h-4" /> Source Code
              </Button>
            </div>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
