import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, School, BookOpen } from "lucide-react";
import WaveDivider from "./WaveDivider";
import farm from "@/assets/images/bible.jpg";
import farmtwo from "@/assets/images/arrow.jpg";
import farmthree from "@/assets/images/teachers.jpg";
import establish from "@/assets/images/establish.jpg";


const institutions = [
  {
    icon: BookOpen,
    name: "Calvary Bible College",
    established: "Est. 2008",
    description: "Training ministers and leaders for effective service in the church and community.",
    gradient: "from-navy to-navy-light",
    delay: 0,
    image: farm
  },
  {
    icon: School,
    name: "Calvary Arrows Nursery & Primary School",
    established: "Est. 2012",
    description: "Building strong foundations through Christ-centered early childhood and primary education.",
    gradient: "from-accent to-gold-light",
    delay: 0.15,
    image: farmtwo
  },
  {
    icon: GraduationCap,
    name: "Calvary Arrows Higher Teacher Training College",
    established: "Est. 2022",
    description: "Preparing dedicated educators to shape the next generation with excellence and integrity.",
    gradient: "from-navy-light to-accent",
    delay: 0.3,
    image: farmthree
  },
    {
    icon: GraduationCap,
    name: "Calvary Educational Establishment",
    established: "Est. 2022",
    description: "A place committed to academic excellence, moral integrity, and holistic formation.",
    gradient: "from-navy-light to-accent",
    delay: 0.3,
    image: establish
  }
];

export const InstitutionsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-20 md:py-32 bg-gradient-to-b from-cream-dark to-background overflow-hidden">
      <WaveDivider position="top" fillColor="hsl(var(--background))" />
      
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-navy/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold tracking-widest uppercase text-sm">
            Our Institutions
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-4">
            Three Pillars of <span className="text-gradient-gold">Excellence</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Each institution serves a unique purpose in our mission to provide 
            transformative, faith-based education.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {institutions.map((institution, index) => (
            <motion.div
              key={institution.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: institution.delay, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="glass-card-solid rounded-2xl p-8 h-full flex flex-col transition-all duration-300 hover:shadow-[var(--shadow-elevated)] border-2 border-transparent hover:border-accent/20">
                {/* Icon */}
                <div className={`w-16 h-20 rounded-xl bg-gradient-to-br ${institution.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {/* <institution.icon className="w-8 h-8 text-primary-foreground" /> */}
                   <img
                      src={String(institution.image)}
                      alt={institution.name}
                      style={{ objectFit: "cover" }}
                      className="mx-auto mb-4 rounded-md object-cover"
                    />
                </div>

                {/* Content */}
                <span className="text-accent text-sm font-medium tracking-wide">
                  {institution.established}
                </span>
                <h3 className="text-xl font-serif font-bold text-foreground mt-2 mb-3 group-hover:text-navy transition-colors">
                  {institution.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed flex-grow">
                  {institution.description}
                </p>

                {/* Learn More Link */}
                <motion.a
                  href="#"
                  className="inline-flex items-center text-accent font-medium mt-6 group/link"
                  whileHover={{ x: 5 }}
                >
                  <span className="animated-underline">Learn More</span>
                  <svg 
                    className="w-4 h-4 ml-2 transition-transform group-hover/link:translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <WaveDivider position="bottom" fillColor="hsl(var(--navy))" />
    </section>
  );
};

export default InstitutionsSection;
