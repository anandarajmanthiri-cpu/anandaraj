import { motion } from "framer-motion";
import { Shield, Lock, Server, Activity, Cpu } from "lucide-react";

const projects = [
  {
    title: "CHRM",
    subtitle: "Central Human Resource Management",
    org: "PSG Software Technologies",
    period: "May 2025 – Nov 2025",
    tech: ["React 18", ".NET Core 8", "SQL Server", "IIS"],
    highlights: [
      "7 modules: Login, Recruitment, Employee Info, Attendance, Payroll, Performance, Reports",
      "AES-128 encrypted payloads with IV for secure data transfer",
      "API Key + Secret validation authentication",
    ],
    icon: Shield,
    gradient: "text-gradient",
    glow: "glow-primary",
  },
  {
    title: "PSG ERP",
    subtitle: "Institution Accounts Module",
    org: "PSG Software Technologies",
    period: "Jan 2025 – May 2025",
    tech: [".NET Core 8", "React 18", "SQL Server"],
    highlights: [
      "Multi-institution management with role-based access",
      "AES + JWT-based authentication for secure communication",
      "Roles: Admin, Institution Admin, Faculty, Student",
    ],
    icon: Lock,
    gradient: "text-gradient-pink",
    glow: "glow-pink",
  },
  {
    title: "Forecast Time Tracker",
    subtitle: "Time Management with Seven Pace",
    org: "Veradis Technologies LLC",
    period: "Aug 2023 – Jul 2024",
    tech: [".NET 8", "Azure Functions", "Azure SQL", "Azure DevOps"],
    highlights: [
      "Compare forecast vs actual time with Seven Pace integration",
      "Role-based access for users and managers",
      "Cloud-native Azure architecture",
    ],
    icon: Activity,
    gradient: "text-gradient-green",
    glow: "glow-primary",
  },
  {
    title: "Azure Monitor Agent Publisher",
    subtitle: "Kafka-based Monitoring Service",
    org: "Veradis Technologies LLC",
    period: "Jan 2024 – Mar 2024",
    tech: ["NestJS", "TypeScript", "SQL Server"],
    highlights: [
      "NestJS microservice with Kafka integration",
      "Azure cloud monitoring and analytics",
    ],
    icon: Cpu,
    gradient: "text-gradient-orange",
    glow: "glow-accent",
  },
  {
    title: "Paperless Billing Service",
    subtitle: "Data Sync Automation",
    org: "Veradis Technologies LLC",
    period: "Mar 2023 – May 2023",
    tech: [".NET Core 6.0", "SQL Server"],
    highlights: [
      "Windows service for Globys–AT&T data synchronization",
      "Automated paperless billing pipeline",
    ],
    icon: Server,
    gradient: "text-gradient",
    glow: "glow-multi",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-primary/5 blur-[120px] animate-color-cycle" />
      <div className="absolute bottom-0 right-1/4 w-60 h-60 rounded-full blur-[100px] animate-pulse-glow" style={{ background: "hsla(330, 85%, 60%, 0.06)" }} />
      <div className="absolute inset-0 animated-bg-grid opacity-15" />

      {/* Marquee */}
      <div className="absolute top-10 w-full overflow-hidden opacity-[0.04] pointer-events-none">
        <div className="animate-marquee whitespace-nowrap text-5xl font-black">
          <span className="mx-8">PROJECTS</span><span className="mx-8">•</span>
          <span className="mx-8">SECURITY</span><span className="mx-8">•</span>
           <span className="mx-8">ENCRYPTION</span>{/*<span className="mx-8">•</span> */}
          {/* <span className="mx-8">PROJECTS</span><span className="mx-8">•</span>
          <span className="mx-8">SECURITY</span><span className="mx-8">•</span>
          <span className="mx-8">ENCRYPTION</span><span className="mx-8">•</span> */}
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gradient-pink font-mono text-sm tracking-widest uppercase mb-2 font-bold">What I've Built</p>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient-rainbow">Key Projects</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40, rotate: i % 2 === 0 ? -1 : 1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`glass-rainbow rounded-xl p-6 group hover:${project.glow} transition-all duration-500`}
            >
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                  className="p-2 rounded-lg bg-accent/10 text-accent"
                >
                  <project.icon className="w-5 h-5" />
                </motion.div>
                <div>
                  <h3 className={`font-bold text-lg ${project.gradient}`}>{project.title}</h3>
                  <p className="text-muted-foreground text-xs">{project.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3 text-xs text-muted-foreground">
                <span className="text-primary font-mono">{project.org}</span>
                <span>•</span>
                <span>{project.period}</span>
              </div>

              <ul className="space-y-1.5 mb-4">
                {project.highlights.map((h, j) => (
                  <li key={j} className="text-muted-foreground text-sm flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="px-2 py-1 rounded text-xs font-mono bg-secondary text-primary">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
