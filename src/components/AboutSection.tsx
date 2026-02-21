import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, Heart, Users } from "lucide-react";

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: BookOpen,
      title: "Academic Excellence",
      description: "Rigorous curriculum that prepares students for success"
    },
    {
      icon: Heart,
      title: "Faith Foundation",
      description: "Christ-centered values woven into every aspect of learning"
    },
    {
      icon: Users,
      title: "Community",
      description: "A nurturing environment where every student belongs"
    }
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-navy rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="text-accent font-semibold tracking-widest uppercase text-sm">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-4 mb-6 leading-tight">
              Nurturing Tomorrow's
              <span className="text-gradient-gold"> Leaders</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Since 2008, Calvary Educational Establishment has been a beacon of excellence 
              in Bamenda, Cameroon. We believe that true education goes beyond academics—it 
              shapes character, builds competence, and inspires courage in every student.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Our institutions provide a holistic learning experience where faith and 
              knowledge come together to prepare students for meaningful lives of service 
              and leadership.
            </p>
            <motion.a
              href="#"
              className="inline-flex items-center text-accent font-semibold group"
              whileHover={{ x: 5 }}
            >
              <span className="animated-underline">Read Our Full Story</span>
              <svg 
                className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.15 }}
                className="flex gap-5 p-6 rounded-xl bg-card shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glass)] transition-all duration-300 border border-border/50"
              >
                <div className="flex-shrink-0 w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg text-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
