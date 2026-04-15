import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Software Engineer",
    company: "PSG Software Technologies",
    period: "Sep 2024 – Present",
    description: "Building secure enterprise applications including CHRM and ERP systems with React 18, .NET Core 8, and advanced encryption.",
    color: "text-gradient",
    glow: "glow-primary",
  },
  {
    role: "Software Engineer",
    company: "Veradis Technologies LLC",
    period: "Sep 2022 – Sep 2024",
    description: "Developed cloud-native applications using Azure Functions, NestJS microservices, and .NET Core for enterprise clients.",
    color: "text-gradient-pink",
    glow: "glow-accent",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-accent/5 blur-[120px] animate-pulse-glow" />
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full blur-[100px] animate-pulse-glow" style={{ background: "hsla(25, 95%, 55%, 0.06)", animationDelay: "2s" }} />
      <div className="absolute inset-0 animated-bg-grid opacity-15" />

      {/* Marquee */}
      {/* <div className="absolute bottom-8 w-full overflow-hidden opacity-[0.04] pointer-events-none">
        <div className="animate-marquee whitespace-nowrap text-5xl font-black">
          <span className="mx-8">EXPERIENCE</span><span className="mx-8">•</span>
          <span className="mx-8">CAREER</span><span className="mx-8">•</span>
          <span className="mx-8">GROWTH</span><span className="mx-8">•</span>
          <span className="mx-8">EXPERIENCE</span><span className="mx-8">•</span>
          <span className="mx-8">CAREER</span><span className="mx-8">•</span>
          <span className="mx-8">GROWTH</span><span className="mx-8">•</span>
        </div>
      </div> */}

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gradient-orange font-mono text-sm tracking-widest uppercase mb-2 font-bold">Career Path</p>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient-rainbow">Professional Experience</h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.02 }}
              className={`glass-rainbow rounded-xl p-6 relative group hover:${exp.glow} transition-all duration-500`}
            >
              <div className="flex items-start gap-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="p-3 rounded-lg bg-primary/10 text-primary shrink-0"
                >
                  <Briefcase className="w-5 h-5" />
                </motion.div>
                <div>
                  <h3 className={`font-bold text-lg ${exp.color}`}>{exp.role}</h3>
                  <p className="text-primary font-mono text-sm">{exp.company}</p>
                  <p className="text-muted-foreground text-xs mt-1">{exp.period}</p>
                  <p className="text-muted-foreground text-sm mt-3 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
