import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/anandaraj/videos/bg-video.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-background/80" />

      {/* Animated grid */}
      <div className="absolute inset-0 animated-bg-grid opacity-40" />

      {/* Multi-color animated orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/15 blur-[120px] animate-pulse-glow animate-color-cycle" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/15 blur-[120px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full blur-[100px] animate-pulse-glow" style={{ background: "hsla(330, 85%, 60%, 0.1)", animationDelay: "3s" }} />
      <div className="absolute bottom-1/3 right-1/3 w-48 h-48 rounded-full blur-[80px] animate-pulse-glow" style={{ background: "hsla(150, 80%, 50%, 0.08)", animationDelay: "2s" }} />

      {/* Orbiting particles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0">
        <div className="animate-orbit">
          <div className="w-2 h-2 rounded-full bg-primary/60" />
        </div>
        <div className="animate-orbit" style={{ animationDelay: "-4s", animationDuration: "16s" }}>
          <div className="w-1.5 h-1.5 rounded-full bg-accent/60" />
        </div>
        <div className="animate-orbit" style={{ animationDelay: "-8s", animationDuration: "20s" }}>
          <div className="w-1 h-1 rounded-full" style={{ background: "hsl(330, 85%, 60%)" }} />
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
        {/* Profile Picture */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative"
        >
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden glass-rainbow glow-multi p-1">
            <img
              src="/anandaraj/images/profile.jpg"
              alt="Anandaraj M"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-green-500 border-4 border-background animate-pulse" />
          {/* Ring animation */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-8px] rounded-full"
            style={{
              border: "2px dashed hsla(190, 90%, 50%, 0.2)",
            }}
          />
        </motion.div>

        {/* Hero Text */}
        <div className="text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gradient-green font-mono text-sm md:text-base mb-2 tracking-widest uppercase font-bold"
          >
            Full Stack Developer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black mb-4"
          >
            <span className="text-foreground">ANANDARAJ</span>{" "}
            <span className="text-gradient-rainbow">M</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="font-mono text-sm md:text-base mb-6 overflow-hidden"
          >
            <motion.span
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-primary"
            >
              {">"}{" "}
            </motion.span>
            <span className="text-gradient-pink">ASP.NET Core</span>
            <span className="text-muted-foreground"> • </span>
            <span className="text-gradient">React</span>
            <span className="text-muted-foreground"> • </span>
            <span className="text-gradient-orange">SQL Server</span>
            <span className="text-muted-foreground"> • </span>
            <span className="text-gradient-green">Azure</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="text-muted-foreground max-w-xl text-sm md:text-base leading-relaxed mb-8"
          >
            3+ years crafting secure, scalable enterprise applications with expertise in
            AES encryption, JWT authentication, and cloud-native architectures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            <a href="#projects" className="group relative px-6 py-3 rounded-lg font-semibold overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-[rainbow-shift_3s_linear_infinite]" />
              <span className="relative text-primary-foreground">View Projects</span>
            </a>
            <a href="#contact" className="px-6 py-3 rounded-lg glass-rainbow text-foreground font-semibold hover:bg-secondary/50 transition-colors">
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>

      {/* Moving text marquee */}
      <div className="absolute bottom-20 w-full overflow-hidden opacity-[0.07] pointer-events-none">
        <div className="animate-marquee whitespace-nowrap text-6xl font-black">
          <span className="mx-8">FULL</span>
          <span className="mx-8">STACK</span>
          <span className="mx-8">DEVELOPER</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float"
      >
        <ChevronDown className="w-6 h-6 text-primary" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
