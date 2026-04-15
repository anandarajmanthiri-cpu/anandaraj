import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="py-24 relative overflow-hidden">
    <div className="absolute bottom-0 left-1/2 w-96 h-96 rounded-full bg-accent/5 blur-[120px] animate-color-cycle" />
    <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] animate-pulse-glow" style={{ background: "hsla(330, 85%, 60%, 0.06)" }} />
    <div className="absolute inset-0 animated-bg-grid opacity-15" />

    {/* Marquee */}
    {/* <div className="absolute bottom-6 w-full overflow-hidden opacity-[0.04] pointer-events-none">
      <div className="animate-marquee-reverse whitespace-nowrap text-5xl font-black">
        <span className="mx-8">CONNECT</span><span className="mx-8">•</span>
        <span className="mx-8">COLLABORATE</span><span className="mx-8">•</span>
        <span className="mx-8">CREATE</span><span className="mx-8">•</span>
        <span className="mx-8">CONNECT</span><span className="mx-8">•</span>
        <span className="mx-8">COLLABORATE</span><span className="mx-8">•</span>
        <span className="mx-8">CREATE</span><span className="mx-8">•</span>
      </div>
    </div> */}

    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-gradient-pink font-mono text-sm tracking-widest uppercase mb-2 font-bold">Get In Touch</p>
        <h2 className="text-3xl md:text-5xl font-bold text-gradient-rainbow">Contact</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-xl mx-auto glass-rainbow rounded-xl p-8 glow-multi"
      >
        <div className="space-y-6">
          <motion.a whileHover={{ x: 6 }} href="mailto:anandarajmanthiri@gmail.com" className="flex items-center gap-4 group">
            <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Email</p>
              <p className="text-gradient font-mono text-sm">anandarajmanthiri@gmail.com</p>
            </div>
          </motion.a>

          <motion.a whileHover={{ x: 6 }} href="tel:+919360262798" className="flex items-center gap-4 group">
            <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Phone</p>
              <p className="text-gradient-pink font-mono text-sm">+91 9360262798</p>
            </div>
          </motion.a>

          <motion.a whileHover={{ x: 6 }} href="https://rb.gy/dumwr4" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
            <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">LinkedIn</p>
              <p className="text-gradient-green font-mono text-sm">linkedin.com/in/anandaraj</p>
            </div>
          </motion.a>

          <motion.div whileHover={{ x: 6 }} className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10 text-primary">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Location</p>
              <p className="text-gradient-orange text-sm font-semibold">Coimbatore, Tamil Nadu, India</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ContactSection;
