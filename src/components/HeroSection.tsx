import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
// import heroImage from "@/assets/hero-students.jpg";
import heroImage from "@/assets/images/green12.jpeg";
import WaveDivider from "./WaveDivider";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 hero-overlay" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse-soft" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "1.5s" }} />

      {/* Content */}
      <div className="relative z-10 section-container py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Glassmorphism Card */}
          <div className="glass-card rounded-2xl p-8 md:p-12 lg:p-16">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-accent font-medium tracking-widest uppercase text-sm mb-6"
            >
              Welcome to Calvary Educational Establishment
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-primary-foreground leading-tight mb-6"
            >
              Shaping Character.
              <br />
              <span className="text-gradient-gold">Building Competence.</span>
              <br />
              Inspiring Courage.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10"
            >
              Christ-centered education nurturing minds, hearts, and futures in Bamenda, Cameroon.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button 
                size="lg" 
                className="bg-accent hover:bg-gold-dark text-accent-foreground font-semibold px-8 py-6 text-lg rounded-xl shadow-[var(--shadow-gold)] hover:shadow-lg transition-all duration-300"
              >
                Explore Our Schools
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-primary-foreground/30 hover:bg-primary-foreground/10 font-semibold px-8 py-6 text-lg rounded-xl transition-all duration-300"
              >
                Contact Us
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center text-primary-foreground/60"
        >
          <span className="text-sm mb-2">Discover More</span>
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>

      {/* Wave Divider */}
      <WaveDivider position="bottom" />
    </section>
  );
};

export default HeroSection;
