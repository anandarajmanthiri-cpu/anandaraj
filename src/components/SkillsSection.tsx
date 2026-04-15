import { motion } from "framer-motion";
import { Code2, Layers, Database, Cloud } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Languages / Web",
    skills: ["C#", "JavaScript", "TypeScript", "jQuery"],
    gradient: "text-gradient",
    glowColor: "glow-primary",
    tagBg: "bg-primary/10 text-primary",
  },
  {
    icon: Layers,
    title: "Frameworks",
    skills: ["ASP.NET Core", "Web API", "React 18", "Node.js", "Express.js", "NestJS"],
    gradient: "text-gradient-pink",
    glowColor: "glow-pink",
    tagBg: "bg-accent/10 text-accent",
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["SQL Server", "Azure SQL"],
    gradient: "text-gradient-orange",
    glowColor: "glow-accent",
    tagBg: "bg-secondary text-secondary-foreground",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    skills: ["Azure Functions", "Azure DevOps"],
    gradient: "text-gradient-green",
    glowColor: "glow-primary",
    tagBg: "bg-primary/10 text-primary",
  },
];

const tools = ["Visual Studio", "VS Code", "SQL Server Management Studio", "IIS"];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Animated bg orbs */}
      <div className="absolute top-0 left-1/2 w-80 h-80 rounded-full bg-primary/5 blur-[100px] animate-color-cycle" />
      <div className="absolute bottom-0 right-0 w-60 h-60 rounded-full blur-[100px] animate-pulse-glow" style={{ background: "hsla(330, 85%, 60%, 0.06)" }} />
      <div className="absolute inset-0 animated-bg-grid opacity-20" />

      {/* Moving text background */}
      <div className="absolute top-12 w-full overflow-hidden opacity-[0.04] pointer-events-none">
        <div className="animate-marquee-reverse whitespace-nowrap text-5xl font-black">
          <span className="mx-6">C#</span><span className="mx-6">•</span>
          <span className="mx-6">REACT</span><span className="mx-6">•</span>
          <span className="mx-6">NODE.JS</span><span className="mx-6">•</span>
          <span className="mx-6">AZURE</span><span className="mx-6">•</span>
          <span className="mx-6">TYPESCRIPT</span><span className="mx-6">•</span>
          <span className="mx-6">C#</span><span className="mx-6">•</span>
          <span className="mx-6">REACT</span><span className="mx-6">•</span>
          <span className="mx-6">NODE.JS</span><span className="mx-6">•</span>
          <span className="mx-6">AZURE</span><span className="mx-6">•</span>
          <span className="mx-6">TYPESCRIPT</span><span className="mx-6">•</span>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gradient-green font-mono text-sm tracking-widest uppercase mb-2 font-bold">What I Work With</p>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient-rainbow">Technical Skills</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`glass-rainbow rounded-xl p-6 ${cat.glowColor} group`}
            >
              <cat.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className={`font-semibold text-lg mb-4 ${cat.gradient}`}>{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className={`px-3 py-1 rounded-full text-xs font-mono ${cat.tagBg}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass-rainbow rounded-xl p-6 text-center glow-multi"
        >
          <h3 className="text-gradient-orange font-semibold mb-4">Tools & Environment</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {tools.map((tool) => (
              <span key={tool} className="px-4 py-2 rounded-lg text-sm font-mono bg-secondary/50 text-muted-foreground hover:text-primary transition-colors">
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
