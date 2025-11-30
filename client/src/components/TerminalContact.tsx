import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal as TerminalIcon, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Command {
  input: string;
  output: React.ReactNode;
}

const AVAILABLE_COMMANDS = ["help", "email", "socials", "status", "cv", "clear", "exit"];

export function TerminalContact() {
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState<Command[]>([
    { 
      input: "init", 
      output: <span className="text-primary">Welcome to Uplink v2.0. Type 'help' for available commands.</span> 
    }
  ]);
  const [currentInput, setCurrentInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [history, isOpen]);

  // Focus input on click
  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  const fetchGitHubStats = async () => {
    try {
      // Fetching real data from GitHub API (using a public user for demo, e.g., 'torvalds' or similar, 
      // but in a real portfolio, this would be the user's username)
      // For this demo, we'll simulate a fetch to avoid rate limits or auth issues in the preview
      // In production: const res = await fetch('https://api.github.com/users/YOUR_USERNAME');
      
      // Simulating network delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      return {
        public_repos: 42,
        followers: 1337,
        following: 120,
        last_commit: "feat: optimize neural network inference engine",
        status: "OPERATIONAL"
      };
    } catch (error) {
      return null;
    }
  };

  const handleCommand = async (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    let output: React.ReactNode;

    // Add to command history for Up/Down navigation
    if (trimmedCmd) {
      setCommandHistory(prev => [...prev, trimmedCmd]);
      setHistoryIndex(-1); // Reset history index
    }

    // Optimistically add command to history
    setHistory(prev => [...prev, { input: cmd, output: null }]);

    switch (trimmedCmd) {
      case "help":
        output = (
          <div className="space-y-1 text-muted-foreground">
            <p>Available commands:</p>
            <div className="grid grid-cols-[100px_1fr] gap-2">
              <span className="text-secondary">email</span>
              <span>Send an email transmission</span>
            </div>
            <div className="grid grid-cols-[100px_1fr] gap-2">
              <span className="text-secondary">socials</span>
              <span>List communication channels</span>
            </div>
            <div className="grid grid-cols-[100px_1fr] gap-2">
              <span className="text-secondary">status</span>
              <span>Check system status & GitHub activity</span>
            </div>
            <div className="grid grid-cols-[100px_1fr] gap-2">
              <span className="text-secondary">cv</span>
              <span>Download secure personnel file (Resume)</span>
            </div>
            <div className="grid grid-cols-[100px_1fr] gap-2">
              <span className="text-secondary">clear</span>
              <span>Clear terminal history</span>
            </div>
            <div className="grid grid-cols-[100px_1fr] gap-2">
              <span className="text-secondary">exit</span>
              <span>Close the terminal uplink</span>
            </div>
          </div>
        );
        break;
      
      case "socials":
        output = (
          <div className="space-y-1">
            <p>Active channels:</p>
            <p><a href="#" className="text-primary hover:underline">github.com/ryanchoi-dev</a></p>
            <p><a href="#" className="text-primary hover:underline">linkedin.com/in/ryanchoi-dev</a></p>
            <p><a href="#" className="text-primary hover:underline">twitter.com/ryanchoi_code</a></p>
          </div>
        );
        break;

      case "status":
        // Show loading state first
        setHistory(prev => {
          const newHistory = [...prev];
          newHistory[newHistory.length - 1].output = <span className="text-primary animate-pulse">Establishing connection to GitHub mainframe...</span>;
          return newHistory;
        });

        const stats = await fetchGitHubStats();
        
        output = (
          <div className="space-y-2 font-mono text-sm">
            <div className="text-green-500">System Status: {stats?.status || "UNKNOWN"}</div>
            <div className="text-muted-foreground">----------------------------------------</div>
            <div className="grid grid-cols-[120px_1fr] gap-2">
              <span className="text-secondary">Repositories:</span>
              <span>{stats?.public_repos}</span>
            </div>
            <div className="grid grid-cols-[120px_1fr] gap-2">
              <span className="text-secondary">Followers:</span>
              <span>{stats?.followers}</span>
            </div>
            <div className="grid grid-cols-[120px_1fr] gap-2">
              <span className="text-secondary">Last Commit:</span>
              <span>{stats?.last_commit}</span>
            </div>
            <div className="text-muted-foreground">----------------------------------------</div>
            <div className="text-primary">Telemetry data received.</div>
          </div>
        );
        break;

      case "cv":
        output = (
          <div className="text-secondary">
            <p>Initiating secure file transfer...</p>
            <p className="text-xs text-muted-foreground mt-1">Downloading: senior_engineer_resume.pdf</p>
          </div>
        );
        // Create a dummy PDF file for download simulation
        setTimeout(() => {
          const link = document.createElement('a');
          link.href = '/assets/resume.pdf'; // Ensure this file exists or use a placeholder
          link.download = 'senior_engineer_resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }, 1500);
        break;

      case "email":
        output = (
          <div className="text-secondary">
            Opening default mail client...
          </div>
        );
        setTimeout(() => {
           window.location.href = "mailto:ryan.choi@example.com";
        }, 1000);
        break;

      case "clear":
        setHistory([]);
        return;

      case "exit":
        setIsOpen(false);
        return;

      case "":
        output = null;
        break;

      default:
        output = <span className="text-destructive">Command not found: {trimmedCmd}. Type 'help' for assistance.</span>;
    }

    // Update the last history entry with the actual output
    setHistory(prev => {
      const newHistory = [...prev];
      // If it was a status command, we already updated it optimistically, so we replace it
      // For others, we just update the output
      if (trimmedCmd === "status") {
         newHistory[newHistory.length - 1].output = output;
      } else if (trimmedCmd !== "clear") {
         newHistory[newHistory.length - 1].output = output;
      }
      return newHistory;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCommand(currentInput);
      setCurrentInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = Math.min(commandHistory.length - 1, historyIndex + 1);
        if (historyIndex === commandHistory.length - 1) {
          setHistoryIndex(-1);
          setCurrentInput("");
        } else {
          setHistoryIndex(newIndex);
          setCurrentInput(commandHistory[newIndex]);
        }
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = AVAILABLE_COMMANDS.find(cmd => cmd.startsWith(currentInput.toLowerCase()));
      if (match) {
        setCurrentInput(match);
      }
    }
  };

  return (
    <section id="terminal" className="py-24 bg-background relative overflow-hidden border-t border-border">
      <div className="container max-w-4xl text-center">
        <div className="mb-12">
          <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-6">
            Secure <span className="text-primary">Uplink</span>
          </h2>
          <p className="text-xl text-muted-foreground font-mono max-w-2xl mx-auto">
            Standard forms are obsolete. Establish a direct connection via the command line interface below.
          </p>
        </div>

        {!isOpen ? (
          <Button 
            size="lg" 
            onClick={() => setIsOpen(true)}
            className="h-16 px-8 text-xl font-mono uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all"
          >
            <TerminalIcon className="mr-3 w-6 h-6" /> Initialize Terminal
          </Button>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-3xl mx-auto h-[500px] bg-black border border-border rounded-lg shadow-2xl overflow-hidden flex flex-col text-left font-mono text-sm md:text-base relative"
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-muted/10 border-b border-border">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="text-muted-foreground text-xs uppercase tracking-widest">ryan.choi@portfolio:~</div>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsOpen(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Terminal Body */}
            <div 
              className="flex-1 p-6 overflow-y-auto scrollbar-hide space-y-4" 
              onClick={handleTerminalClick}
            >
              {history.map((entry, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span className="text-secondary">➜</span>
                    <span className="text-primary">~</span>
                    <span className="text-foreground">{entry.input}</span>
                  </div>
                  {entry.output && <div className="pl-6">{entry.output}</div>}
                </div>
              ))}
              
              {/* Input Line */}
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-secondary">➜</span>
                <span className="text-primary">~</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent border-none outline-none text-foreground placeholder-muted-foreground/50"
                  autoFocus
                  spellCheck={false}
                  autoComplete="off"
                />
              </div>
              <div ref={bottomRef} />
            </div>

            {/* Scanline Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.1)_50%)] bg-[size:100%_4px] pointer-events-none opacity-50" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
