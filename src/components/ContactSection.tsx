import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import WaveDivider from "./WaveDivider";
import farm from "@/assets/images/farm.jpeg";
import farmtwo from "@/assets/images/green12.jpeg";
import farmthree from "@/assets/images/farmthree.jpeg";
import green11 from "@/assets/images/green11.jpeg";
import green12 from "@/assets/images/green12.jpeg";
import green13 from "@/assets/images/green13.jpeg";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    content: "Bamenda, North West Region, Cameroon",
    subtext: "Come see our beautiful campus",
    image: farm
  },
  {
    icon: Phone,
    title: "Call Us",
    content: "+237 677 233 516",
    subtext: "Monday - Friday, 8am - 5pm",
    image: farmtwo
  },
  {
    icon: Mail,
    title: "Email Us",
    content: "calvarybiblecollege_cameroon@yahoo.com",
    subtext: "We respond within 24 hours",
    image: farmthree
  },  
  {
    icon: MapPin,
    title: "Visit Us",
    content: "Bamenda, North West Region, Cameroon",
    subtext: "Come see our beautiful campus",
    image: green12
  },
  {
    icon: Phone,
    title: "Call Us",
    content: "+237 677 233 516",
    subtext: "Monday - Friday, 8am - 5pm",
    image: green11
  },
  {
    icon: Mail,
    title: "Email Us",
    content: "calvarybiblecollege_cameroon@yahoo.com",
    subtext: "We respond within 24 hours",
    image: green13
  }
];

export const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-20 md:py-32 bg-background overflow-hidden">
      <WaveDivider position="top" fillColor="hsl(var(--navy))" />
      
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
  );
};

export default ContactSection;
