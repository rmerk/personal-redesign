import { Button } from "@/components/ui/button";
import { VideoPreview } from "@/components/VideoPreview";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArrowRight, ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { useEffect, useCallback } from "react";

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  links: { demo: string; code: string };
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function ProjectModal({ project, isOpen, onClose, onNext, onPrev }: ProjectModalProps) {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isOpen) return;
    
    if (e.key === "ArrowRight") {
      onNext();
    } else if (e.key === "ArrowLeft") {
      onPrev();
    }
  }, [isOpen, onNext, onPrev]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-3xl bg-background/95 backdrop-blur-xl border-primary/50 text-foreground">
        <DialogHeader>
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-primary text-sm tracking-widest">
              SECURE CONNECTION ESTABLISHED
            </span>
            <span className="font-mono text-muted-foreground text-sm">
              ID: {project.id}
            </span>
          </div>
          <DialogTitle className="text-4xl md:text-5xl font-display font-bold uppercase text-primary mb-2">
            {project.title}
          </DialogTitle>
          <DialogDescription className="text-lg font-mono text-muted-foreground">
            {project.description}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="aspect-video w-full overflow-hidden rounded-md border border-border relative group">
            <VideoPreview />
            
            {/* Navigation Arrows (Visible on hover or focus) */}
            <button 
              onClick={(e) => { e.stopPropagation(); onPrev(); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-primary border border-primary/30 hover:bg-primary hover:text-black transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
              aria-label="Previous Project"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button 
              onClick={(e) => { e.stopPropagation(); onNext(); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-primary border border-primary/30 hover:bg-primary hover:text-black transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
              aria-label="Next Project"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-xl font-bold uppercase border-b border-border pb-2">
              Mission Brief
            </h4>
            <p className="font-mono text-muted-foreground leading-relaxed">
              {project.longDescription}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-xl font-bold uppercase border-b border-border pb-2">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-3">
              {project.tech.map((t) => (
                <span key={t} className="px-3 py-1 border border-secondary/30 bg-secondary/5 text-secondary font-mono text-sm uppercase tracking-wider">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Link href={`/project/${project.id}`} className="flex-1">
            <Button className="w-full gap-2 font-mono uppercase bg-primary text-primary-foreground hover:bg-primary/90">
              Full Case Study <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <div className="flex gap-4 flex-1">
            <Button variant="outline" className="flex-1 gap-2 font-mono uppercase border-primary/50 text-primary hover:bg-primary/10">
              <Github className="w-4 h-4" /> Code
            </Button>
            <Button variant="outline" className="flex-1 gap-2 font-mono uppercase border-primary/50 text-primary hover:bg-primary/10">
              <ExternalLink className="w-4 h-4" /> Demo
            </Button>
          </div>
        </div>
        
        {/* Keyboard Hint */}
        <div className="absolute -bottom-8 left-0 right-0 text-center text-xs font-mono text-muted-foreground hidden md:block">
          [ Use <span className="text-primary">←</span> / <span className="text-primary">→</span> keys to navigate ]
        </div>
      </DialogContent>
    </Dialog>
  );
}
