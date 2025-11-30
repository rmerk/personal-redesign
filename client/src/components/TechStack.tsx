import { cn } from "@/lib/utils";

const technologies = [
  "React", "TypeScript", "Node.js", "Python", "AWS", "Docker", "Kubernetes", 
  "GraphQL", "PostgreSQL", "Redis", "Next.js", "TailwindCSS", "Framer Motion", 
  "Rust", "Go", "Terraform", "CI/CD", "System Design"
];

export function TechStack() {
  return (
    <section className="py-12 border-y border-border bg-card/30 overflow-hidden">
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee whitespace-nowrap flex gap-8 md:gap-16 items-center">
          {technologies.map((tech, index) => (
            <span 
              key={index} 
              className={cn(
                "text-2xl md:text-4xl font-display font-bold uppercase text-muted-foreground/50 transition-all duration-300 cursor-default",
                "hover:text-primary hover:scale-110 hover:blur-0 blur-[1px]"
              )}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex gap-8 md:gap-16 items-center ml-8 md:ml-16">
          {technologies.map((tech, index) => (
            <span 
              key={`duplicate-${index}`} 
              className={cn(
                "text-2xl md:text-4xl font-display font-bold uppercase text-muted-foreground/50 transition-all duration-300 cursor-default",
                "hover:text-primary hover:scale-110 hover:blur-0 blur-[1px]"
              )}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
