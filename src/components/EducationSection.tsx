import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  { degree: "M.Sc (Computer Science)", institution: "Karpagam Academy of Higher Education, Coimbatore", period: "2020 – 2022", gradient: "text-gradient" },
  { degree: "B.Sc (Computer Science)", institution: "National College (Autonomous), Tiruchirappalli", period: "2017 – 2020", gradient: "text-gradient-pink" },
  { degree: "HSC", institution: "Bharathi Matric Hr. Sec. School, Kallakurichi", period: "2017", gradient: "text-gradient-orange" },
];

const EducationSection = () => (
  <section id="education" className="py-24 relative overflow-hidden">
    <div className="absolute top-1/3 right-0 w-72 h-72 rounded-full blur-[100px] animate-pulse-glow" style={{ background: "hsla(150, 80%, 50%, 0.06)" }} />
    <div className="absolute inset-0 animated-bg-grid opacity-15" />

    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-gradient-green font-mono text-sm tracking-widest uppercase mb-2 font-bold">Academic Background</p>
        <h2 className="text-3xl md:text-5xl font-bold text-gradient-rainbow">Education</h2>
      </motion.div>

      <div className="max-w-2xl mx-auto space-y-6">
        {education.map((edu, i) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ x: 8, scale: 1.01 }}
            className="glass-rainbow rounded-xl p-6 flex items-start gap-4 hover:glow-multi transition-all duration-500"
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="p-3 rounded-lg bg-primary/10 text-primary shrink-0"
            >
              <GraduationCap className="w-5 h-5" />
            </motion.div>
            <div>
              <h3 className={`font-bold ${edu.gradient}`}>{edu.degree}</h3>
              <p className="text-muted-foreground text-sm">{edu.institution}</p>
              <p className="text-primary font-mono text-xs mt-1">{edu.period}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default EducationSection;
