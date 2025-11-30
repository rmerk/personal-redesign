import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send, Twitter } from "lucide-react";

export function Contact() {
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

      <div className="container max-w-5xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-7xl font-display font-bold uppercase mb-6">
                Open <span className="text-primary">Uplink</span>
              </h2>
              <p className="text-xl text-muted-foreground font-mono leading-relaxed">
                Ready to initiate a new project? Transmit your data below. Secure channel established.
              </p>
            </div>

            <div className="space-y-6">
              <a href="#" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                <div className="p-3 border border-border bg-card group-hover:border-primary transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <span className="font-mono text-lg">hello@manus.ai</span>
              </a>
              
              <div className="flex gap-4">
                {[Github, Linkedin, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="p-3 border border-border bg-card hover:border-secondary hover:text-secondary transition-all hover:-translate-y-1">
                    <Icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 bg-card/30 p-8 border border-border backdrop-blur-sm"
          >
            <div className="space-y-2">
              <label className="font-mono text-sm text-primary uppercase tracking-wider">Identity</label>
              <Input 
                placeholder="ENTER_NAME" 
                className="bg-background/50 border-border font-mono focus:border-primary focus:ring-primary/20 rounded-none h-12"
              />
            </div>
            
            <div className="space-y-2">
              <label className="font-mono text-sm text-primary uppercase tracking-wider">Frequency</label>
              <Input 
                type="email" 
                placeholder="ENTER_EMAIL" 
                className="bg-background/50 border-border font-mono focus:border-primary focus:ring-primary/20 rounded-none h-12"
              />
            </div>
            
            <div className="space-y-2">
              <label className="font-mono text-sm text-primary uppercase tracking-wider">Transmission</label>
              <Textarea 
                placeholder="ENTER_MESSAGE_DATA..." 
                className="bg-background/50 border-border font-mono focus:border-primary focus:ring-primary/20 rounded-none min-h-[150px]"
              />
            </div>

            <Button className="w-full h-14 bg-primary text-primary-foreground hover:bg-primary/90 font-mono uppercase tracking-widest text-lg rounded-none group">
              <span className="mr-2">Send Transmission</span>
              <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.form>

        </div>
      </div>
    </section>
  );
}
