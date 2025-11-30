import { motion } from "framer-motion";

const experiences = [
  {
    id: "01",
    role: "Senior Software Engineer",
    company: "TechCorp Industries",
    date: "2021 - Present",
    achievements: [
      "Architected a microservices-based payment gateway processing $50M+ annually.",
      "Led a team of 8 developers, improving sprint velocity by 40% through better CI/CD practices.",
      "Reduced cloud infrastructure costs by 25% by optimizing AWS Lambda usage."
    ]
  },
  {
    id: "02",
    role: "Full Stack Developer",
    company: "InnovateX Startups",
    date: "2018 - 2021",
    achievements: [
      "Built the MVP for a fintech app that secured Series A funding.",
      "Implemented real-time chat features using WebSockets and Redis.",
      "Migrated legacy monolithic codebase to a modern React/Node.js stack."
    ]
  },
  {
    id: "03",
    role: "Junior Developer",
    company: "WebSolutions Agency",
    date: "2016 - 2018",
    achievements: [
      "Developed 20+ responsive websites for high-profile clients.",
      "Optimized frontend performance, achieving 95+ Lighthouse scores.",
      "Collaborated with designers to implement pixel-perfect UIs."
    ]
  }
];

export function Experience() {
  return (
    <section className="py-24 bg-background relative">
      <div className="container max-w-4xl">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-4">
            System <span className="text-secondary">Logs</span>
          </h2>
          <div className="h-1 w-full bg-gradient-to-r from-secondary to-transparent opacity-50" />
        </div>

        <div className="relative border-l-2 border-border ml-4 md:ml-0 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-background border-2 border-secondary group-hover:bg-secondary transition-colors">
                <div className="absolute inset-0 animate-ping bg-secondary opacity-20 rounded-full" />
              </div>

              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-4">
                <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                  {exp.role}
                </h3>
                <span className="text-primary font-mono text-sm md:text-base">
                  @ {exp.company}
                </span>
              </div>

              <div className="mb-4 font-mono text-sm text-muted-foreground bg-muted/30 inline-block px-2 py-1 rounded">
                [{exp.date}]
              </div>

              <ul className="space-y-3">
                {exp.achievements.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground font-mono text-sm md:text-base leading-relaxed">
                    <span className="text-secondary mt-1">&gt;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
