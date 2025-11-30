import { Button } from "@/components/ui/button";
import { getAllPosts } from "@/lib/content";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import type { BlogPost } from "@/lib/content";

export function Blog() {
  const [articles, setArticles] = useState<BlogPost[]>([]);

  useEffect(() => {
    const posts = getAllPosts();
    setArticles(posts);
  }, []);

  return (
    <section id="blog" className="py-24 bg-background relative border-t border-border">
      <div className="container max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-4">
              Technical <span className="text-secondary">Logs</span>
            </h2>
            <p className="text-muted-foreground font-mono max-w-xl">
              &gt; Decrypting engineering challenges and architectural decisions.
            </p>
          </div>
          <Button 
            variant="outline" 
            className="font-mono uppercase gap-2"
            onClick={() => document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View All Logs <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {articles.map((article) => (
            <Link key={article.slug} href={`/blog/${article.slug}`}>
              <div className="group border border-border bg-card/30 p-6 md:p-8 hover:border-primary transition-all cursor-pointer relative overflow-hidden">
                
                {/* Hover Effect Background */}
                <div className="absolute inset-0 bg-primary/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />

                <div className="relative z-10 flex flex-col md:flex-row gap-6 md:items-start justify-between">
                  <div className="space-y-4 flex-1">
                    <div className="flex flex-wrap gap-3 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                      <span className="text-primary">{article.date}</span>
                      <span>|</span>
                      <span>{article.readTime}</span>
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-display font-bold group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    
                    <p className="text-muted-foreground font-mono leading-relaxed max-w-2xl">
                      {article.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {article.tags.map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-secondary/10 text-secondary text-xs font-mono uppercase border border-secondary/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="hidden md:flex items-center justify-center w-12 h-12 border border-border rounded-full group-hover:border-primary group-hover:text-primary transition-colors">
                    <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
