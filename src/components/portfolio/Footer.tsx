import { Github, Linkedin, Mail, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative py-12 bg-background border-t border-border/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-6">
            <a 
              href="https://github.com/V7-Vinay" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <Github size={28} />
            </a>
            <a 
              href="https://www.linkedin.com/in/vinay-gb-2918842a2/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <Linkedin size={28} />
            </a>
            <a 
              href="https://www.instagram.com/vinay_v7_/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <Instagram size={28} />
            </a>
            <a 
              href="mailto:vinyvini718@gmail.com"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <Mail size={28} />
            </a>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 Vinay-V7. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
