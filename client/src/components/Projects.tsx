import { VideoPreview } from "@/components/VideoPreview";
import { useState } from "react";
import { ProjectModal } from "./ProjectModal";

const projects = [
  {
    id: "01",
    title: "Project: NEBULA",
    description: "Real-time data visualization platform for high-frequency trading algorithms. Processes 1M+ events/sec with sub-millisecond latency.",
    longDescription: "Nebula is a mission-critical dashboard designed for quantitative analysts. It leverages WebGL for rendering millions of data points in real-time without dropping frames. The backend is powered by Rust and WebAssembly to handle the immense throughput required by HFT markets.",
    tech: ["Rust", "WebAssembly", "WebGL", "React"],
    links: { demo: "#", code: "#" }
  },
  {
    id: "02",
    title: "Project: AETHER",
    description: "Decentralized identity management system using zero-knowledge proofs. Built for privacy-first authentication flows.",
    longDescription: "Aether solves the privacy paradox in Web3 authentication. By utilizing ZK-Snarks, users can prove their identity or credentials without revealing the underlying data. The system is fully decentralized and integrates seamlessly with existing OAuth providers.",
    tech: ["Solidity", "Node.js", "ZK-Snarks", "Next.js"],
    links: { demo: "#", code: "#" }
  },
  {
    id: "03",
    title: "Project: VORTEX",
    description: "AI-powered code analysis tool that predicts potential bugs before compilation. Integrated directly into VS Code.",
    longDescription: "Vortex acts as an intelligent pair programmer. It analyzes code patterns and historical bug data to predict potential runtime errors. The model runs locally on the user's machine to ensure code privacy and low latency.",
    tech: ["Python", "TensorFlow", "TypeScript", "VS Code API"],
    links: { demo: "#", code: "#" }
  },
  {
    id: "04",
    title: "Project: SYNTH",
    description: "Browser-based modular synthesizer with audio-reactive visuals. Uses WebAudio API for low-latency sound generation.",
    longDescription: "Synth brings the power of Eurorack modular synthesis to the browser. It features a node-based interface where users can patch together oscillators, filters, and effects. The audio engine is written in C++ and compiled to WebAssembly for near-native performance.",
    tech: ["WebAudio API", "Canvas API", "Vue.js", "C++"],
    links: { demo: "#", code: "#" }
  }
];

export function Projects() {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);

  const handleNext = () => {
    if (selectedProjectIndex === null) return;
    setSelectedProjectIndex((prev) => 
      prev === null ? null : (prev + 1) % projects.length
    );
  };

  const handlePrev = () => {
    if (selectedProjectIndex === null) return;
    setSelectedProjectIndex((prev) => 
      prev === null ? null : (prev - 1 + projects.length) % projects.length
    );
  };

  return (
    <section id="projects" className="relative py-24 bg-background overflow-hidden">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: "url('/assets/project-texture.png')" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <h2 className="text-5xl md:text-7xl font-display font-bold uppercase leading-none">
            Selected <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Deployments
            </span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground font-mono max-w-xl">
            &gt; Accessing secure archives...<br/>
            &gt; Click on a terminal node to inspect classified project data.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              onClick={() => setSelectedProjectIndex(index)}
              className="group relative cursor-pointer overflow-hidden border border-border bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary hover:shadow-[0_0_30px_-5px_var(--color-primary)]"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-border p-4 bg-muted/20 group-hover:bg-primary/10 transition-colors">
                <span className="font-mono text-xl text-primary">{project.id}</span>
                <div className="flex gap-2">
                  <div className="h-2 w-2 rounded-full bg-destructive/50" />
                  <div className="h-2 w-2 rounded-full bg-yellow-500/50" />
                  <div className="h-2 w-2 rounded-full bg-green-500/50" />
                </div>
              </div>

              {/* Preview Area */}
              <div className="h-64 w-full border-b border-border relative overflow-hidden">
                <VideoPreview overlayText="Initialize Protocol" />
              </div>

              {/* Card Body */}
              <div className="p-6">
                <h3 className="text-3xl font-display font-bold uppercase mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground font-mono leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="text-xs font-mono text-secondary uppercase">
                      // {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <ProjectModal 
          project={selectedProjectIndex !== null ? projects[selectedProjectIndex] : null}
          isOpen={selectedProjectIndex !== null}
          onClose={() => setSelectedProjectIndex(null)}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      </div>
    </section>
  );
}
