import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";

interface VideoPreviewProps {
  src?: string; // In a real app, this would be a video URL
  poster?: string; // Fallback image
  overlayText?: string; // Custom text to display on hover
}

export function VideoPreview({ src, poster, overlayText }: VideoPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div 
      className="relative w-full h-full bg-black overflow-hidden group cursor-pointer"
      onMouseEnter={() => setIsPlaying(true)}
      onMouseLeave={() => setIsPlaying(false)}
    >
      {/* Placeholder for actual video implementation */}
      <div className="absolute inset-0 flex items-center justify-center bg-muted/10 group-hover:bg-muted/5 transition-colors">
        {poster ? (
          <img src={poster} alt="Project Preview" className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black" />
        )}
        
        {/* Play Button Overlay */}
        <motion.div 
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: isPlaying ? 0 : 1, scale: isPlaying ? 0.8 : 1 }}
          className="absolute z-10 w-16 h-16 rounded-full border-2 border-primary flex items-center justify-center bg-black/50 backdrop-blur-sm"
        >
          <Play className="w-6 h-6 text-primary fill-primary" />
        </motion.div>

        {/* Simulated Video Playback UI */}
        {isPlaying && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <p className="font-mono text-xs text-primary uppercase tracking-widest animate-pulse">
              {overlayText || "[ Preview Sequence Playing ]"}
            </p>
          </motion.div>
        )}
      </div>
      
      {/* Scanline Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px] pointer-events-none opacity-20" />
    </div>
  );
}
