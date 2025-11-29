import { Code2, Palette, Rocket, Zap } from "lucide-react";

const skills = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "React, TypeScript, Tailwind CSS, Next.js",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Figma, Canva, Responsive Design",
  },
  {
    icon: Rocket,
    title: "Backend & APIs",
    description: "Node.js, REST APIs, GraphQL, PostgreSQL, MongoDB, Supabase",
  },
  {
    icon: Zap,
    title: "Tools & Workflow",
    description: "Git, Vercel, Github",
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 relative bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(270_86%_86%_/_0.12),transparent_50%),radial-gradient(ellipse_at_bottom,hsl(236_69%_70%_/_0.12),transparent_50%)]" />
      <div className="container mx-auto relative z-10">
        <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Skills & Expertise
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="group backdrop-blur-sm bg-card/50 rounded-2xl p-6 border border-primary/20 hover:border-secondary/50 transition-all duration-500 hover:shadow-[0_0_50px_hsl(var(--primary)/0.4),0_0_70px_hsl(var(--secondary)/0.3)] hover:-translate-y-2"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_hsl(var(--primary)/0.3)]">
                  <Icon className="text-primary-foreground" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {skill.title}
                </h3>
                <p className="text-muted-foreground">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
