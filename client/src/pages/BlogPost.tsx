import { Button } from "@/components/ui/button";
import { getPostBySlug } from "@/lib/content";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, Share2, Tag } from "lucide-react";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css"; // Dark theme for code blocks
import { useEffect } from "react";
import { Streamdown } from "streamdown";
import { Link, useRoute } from "wouter";

export default function BlogPost() {
  const [match, params] = useRoute("/blog/:slug");
  const post = params?.slug ? getPostBySlug(params.slug) : null;

  useEffect(() => {
    if (post) {
      Prism.highlightAll();
    }
  }, [post]);

  if (!post) return <div className="p-20 text-center font-mono">Log entry not found.</div>;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-background/80 backdrop-blur-md border-b border-border">
        <Link href="/">
          <Button variant="ghost" className="font-mono uppercase gap-2 hover:text-primary hover:bg-primary/10">
            <ArrowLeft className="w-4 h-4" /> Return to Base
          </Button>
        </Link>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="rounded-full">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
      </nav>

      <main className="pt-32 pb-24 container max-w-3xl">
        
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 space-y-6 text-center"
        >
          <div className="flex items-center justify-center gap-4 text-muted-foreground font-mono text-sm uppercase tracking-widest mb-8">
            <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</span>
            <span>|</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {post.readTime}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-display font-bold uppercase leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {post.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 font-mono text-xs uppercase rounded-full flex items-center gap-2">
                <Tag className="w-3 h-3" /> {tag}
              </span>
            ))}
          </div>
        </motion.header>

        {/* Content */}
        <motion.article 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose prose-invert prose-lg max-w-none font-mono"
        >
          <Streamdown>{post.content}</Streamdown>
        </motion.article>

        {/* Footer */}
        <div className="mt-20 pt-12 border-t border-border text-center">
          <p className="text-muted-foreground font-mono mb-8">
            &gt; End of log entry.
          </p>
          <Link href="/">
            <Button size="lg" className="font-mono uppercase bg-primary text-primary-foreground hover:bg-primary/90">
              Read More Logs
            </Button>
          </Link>
        </div>

      </main>
    </div>
  );
}
