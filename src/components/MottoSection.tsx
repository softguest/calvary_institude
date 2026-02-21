import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const mottoWords = [
  { word: "Character", delay: 0 },
  { word: "•", delay: 0.2, isSymbol: true },
  { word: "Competence", delay: 0.3 },
  { word: "•", delay: 0.5, isSymbol: true },
  { word: "Courage", delay: 0.6 }
];

export const MottoSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="relative py-24 md:py-36 bg-navy overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.1, 0.15]
          }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold-light rounded-full blur-3xl"
        />
        
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_1px_1px,_white_1px,_transparent_0)] bg-[length:40px_40px]" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-accent font-semibold tracking-widest uppercase text-sm">
            Our Motto
          </span>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:gap-6">
            {mottoWords.map((item, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ 
                  delay: item.delay, 
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100
                }}
                className={`
                  ${item.isSymbol 
                    ? "text-accent text-3xl md:text-5xl lg:text-6xl" 
                    : "text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-primary-foreground"
                  }
                `}
              >
                {item.word}
              </motion.span>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-10 text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto"
          >
            These three pillars guide everything we do—shaping students who are 
            morally grounded, academically prepared, and boldly confident.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default MottoSection;
