import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ElementType } from "react";

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: ElementType;
}

export function GlitchText({ text, className, as: Component = "h1" }: GlitchTextProps) {
  return (
    <Component className={cn("relative inline-block font-display font-bold uppercase tracking-tighter", className)}>
      <span className="relative z-10">{text}</span>
      <motion.span
        className="absolute top-0 left-0 -z-10 w-full text-primary opacity-70"
        animate={{
          x: [-2, 2, -1, 0],
          y: [1, -1, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 0.2,
          repeatType: "mirror",
          repeatDelay: 3,
        }}
        style={{ clipPath: "inset(50% 0 0 0)" }}
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute top-0 left-0 -z-10 w-full text-secondary opacity-70"
        animate={{
          x: [2, -2, 1, 0],
          y: [-1, 1, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 0.2,
          repeatType: "mirror",
          repeatDelay: 4,
        }}
        style={{ clipPath: "inset(0 0 50% 0)" }}
      >
        {text}
      </motion.span>
    </Component>
  );
}
