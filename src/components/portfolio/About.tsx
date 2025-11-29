export const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(270_86%_86%_/_0.15),hsl(236_69%_70%_/_0.1),transparent_70%)]" />
      
      <div className="container mx-auto relative z-10">
        <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          About Me
        </h2>
        
        <div className="max-w-3xl mx-auto">
          <div className="backdrop-blur-sm bg-card/80 rounded-3xl p-8 md:p-12 border border-primary/20 shadow-[var(--shadow-blend)] hover:shadow-[0_0_80px_hsl(var(--primary)/0.5),0_0_100px_hsl(var(--secondary)/0.3)] transition-all duration-500">
            <p className="text-lg text-foreground mb-6 leading-relaxed">
              I'm a passionate developer with a keen eye for design and a love for creating 
              seamless user experiences. With good knowledge in modern web technologies, I bring 
              ideas to life through clean, efficient code.
            </p>
            <p className="text-lg text-foreground mb-6 leading-relaxed">
              My journey in web development started with a curiosity about how things work 
              on the internet, and has evolved into a career focused on building scalable, 
              accessible, and beautiful web applications.
            </p>
           
          </div>
        </div>
      </div>
    </section>
  );
};
