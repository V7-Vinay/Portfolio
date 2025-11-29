import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Medi Connect",
    description: "Multilingual, voice-enabled telemedicine app with AI-Based Sympton analysis E-Prescription.",
    tags: ["React-Native", "Node.js", "Firebase", "MongoDB", "NLP", "Speech Recognition"],
    image:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    github:"https://github.com/kyarot/sih",
  },
  {
    title: "Task Management App",
    description: "Collaborative task management tool with real-time updates and team analytics.",
    tags: ["TypeScript", "Next.js", "Prisma", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
  },
  {
    title: "Portfolio Website",
    description: "A beautiful, responsive portfolio showcasing creative work with smooth animations.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,hsl(270_86%_86%_/_0.18),transparent_50%),radial-gradient(circle_at_70%_70%,hsl(236_69%_70%_/_0.18),transparent_50%)]" />
      
      <div className="container mx-auto relative z-10">
        <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Featured Projects
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group backdrop-blur-sm bg-card/60 rounded-3xl overflow-hidden border border-primary/20 hover:border-secondary/50 transition-all duration-500 hover:shadow-[0_0_60px_hsl(var(--primary)/0.5),0_0_80px_hsl(var(--secondary)/0.3)] hover:-translate-y-2"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3 text-foreground">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    Live Demo
                  </Button>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                   <Button
                    size="sm"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary/10"
                    >
                   <Github size={16} />
                   </Button>
                  </a>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
