import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-1000" />
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-in">
            Hi, I'm Vinay
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-200">
            Creative Developer & Designer
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-300">
            Crafting beautiful digital experiences with modern web technologies.
            Passionate about clean code and intuitive design.
          </p>
          
         <div className="flex gap-4 justify-center mb-16 animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-500">
  <a 
    href="/resume.pdf" 
    download="Your-Name-Resume.pdf"
    className="inline-flex items-center justify-center gap-2 h-11 px-8 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_30px_hsl(var(--primary)/0.3)] hover:shadow-[0_0_50px_hsl(var(--primary)/0.5)] transition-all duration-300"
  >
    Download Resume
  </a>
  <Button 
    onClick={() => scrollToSection('contact')}
    variant="outline" 
    size="lg"
    className="border-primary text-primary hover:bg-primary/10 transition-all duration-300"
  >
    Get In Touch
  </Button>
</div>

        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="text-primary" size={32} />
        </div>
      </div>
    </section>
  );
};
