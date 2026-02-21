import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import WaveDivider from "@/components/WaveDivider";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import farmtwo from "@/assets/images/dean.jpeg";
import aboutHero from "@/assets/images/propaitor.jpeg";
import propeitor from "@/assets/images/propaitor.jpeg";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const contactInfo = [
  {
    icon: MapPin,
    title: "Pst(Dr) Nkweti Daniel F.",
    content: "is a dedicated educator and leader with a profound commitment to advancing educational excellence within the Calvary Educational Establishment.",
    subtext: "Pst(Dr) Nkweti Daniel F. is a dedicated educator and leader with a profound commitment to advancing educational excellence within the Calvary Educational Establishment. He has an extensive academic background, having studied at esteemed institutions, including City College of Commerce in Mankon, BUST in Nkwen, COMAT in Nigeria, CFNBI in Texas, Truine Biblical University Washington DC USA, and Corban University amongst others. With a wealth of experience in educational leadership and a passion for nurturing the next generation of learners, Dr. Nkweti has been instrumental in developing innovative programs that emphasize inclusive education and holistic development. His vision is to create a nurturing environment where students can thrive academically and spiritually, preparing them for meaningful contributions to society. Under his guidance the Calvary Educational Establishment that started in 2008 as a  Bible College gave birth to Calvary Arrows Nursery and Primary School in 2012 and Calvary Higher Teacher Training College in 2021 respectively. The Calvary Educational Establishment has flourished, embodying the values of integrity, excellence, and community service. Dr. Nkweti continues to inspire educators and students alike with his dedication to lifelong learning and personal growth.",
    image: propeitor
  },
  {
    icon: Phone,
    title: "Academic Dean",
    content: "+237 677 233 516",
    subtext: "Monday - Friday, 8am - 5pm",
    image: farmtwo
  },
];

const Team = () => {
  return (
    <div className="scroll-smooth">
      <Header />
      <main>
        <TeamHero />
        <TeamComponent />
      </main>
      <Footer />
    </div>
  );
};

export default Team;
// Hero Section with Parallax
const TeamHero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <img 
          src={aboutHero} 
          alt="Calvary Educational community" 
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 hero-overlay" />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 section-container text-center py-32"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent font-semibold tracking-widest uppercase text-sm mb-4"
        >
          About the Team
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground leading-tight max-w-4xl mx-auto"
        >
          A Beacon of Faith,
          <span className="text-gradient-gold"> Learning</span>, and Excellence
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto"
        >
          Discover the journey of faith, purpose, and transformation that has shaped 
          generations of leaders in Bamenda, Cameroon.
        </motion.p>
      </motion.div>

      <WaveDivider position="bottom" />
    </section>
  );
};  


const TeamComponent = () => {
      const ref = useRef(null);
      const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
        <section ref={ref} className="relative py-20 md:py-32 bg-background overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-0 w-80 h-80 bg-navy/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold tracking-widest uppercase text-sm">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-4">
            We'd Love to <span className="text-gradient-gold">Hear From You</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions about admissions, programs, or our mission? 
            Reach out to us anytime.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="text-center p-2 rounded-2xl bg-card shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glass)] transition-all duration-300 border border-border/50"
            >
              {/* Image wrapper */}
              <div className="mx-auto mb-4 w-100 h-80 overflow-hidden rounded-md">
                <img
                  src={String(item.image)}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition-opacity duration-300 p-8
                 flex items-center justify-center 
                 rounded-md">
                  <div>
                    <div className="text-white text-sm font-semibold">{item.title}</div>
                    <p className="text-white text-xs">{item.content}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center"
        >
          <Button 
            size="lg" 
            className="bg-accent hover:bg-gold-dark text-accent-foreground font-semibold px-10 py-6 text-lg rounded-xl shadow-[var(--shadow-gold)] hover:shadow-lg transition-all duration-300"
          >
            Schedule a Campus Visit
          </Button>
        </motion.div>
      </div>
    </section>
  )
}