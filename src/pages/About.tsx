import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WaveDivider from "@/components/WaveDivider";
import { BookOpen, Heart, Target, Users, Sparkles, GraduationCap } from "lucide-react";
import aboutHero from "@/assets/images/propaitor.jpeg";

const About = () => {
  return (
    <div className="scroll-smooth">
      <Header />
      <main>
        <AboutHero />
        <OurStory />
        <MissionVision />
        <GrowthTimeline />
      </main>
      <Footer />
    </div>
  );
};

// Hero Section with Parallax
const AboutHero = () => {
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
          About Us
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
 
// Our Story Section
const OurStory = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    // <section ref={ref} className="py-20 md:py-32 bg-background relative overflow-hidden">
    //   {/* Decorative Elements */}
    //   <div className="absolute top-20 right-0 h-72 bg-accent/5 rounded-full blur-3xl" />
    //   <div className="absolute bottom-20 left-0 h-96 bg-navy/5 rounded-full blur-3xl" />

    //   <div className="section-container relative z-10">
    //     <motion.div
    //       initial={{ opacity: 0, y: 40 }}
    //       animate={isInView ? { opacity: 1, y: 0 } : {}}
    //       transition={{ duration: 0.7 }}
    //       className="max-w-4xl mx-auto"
    //     >
    //       {/* Section Header */}
    //       <div className="text-center mb-12">
    //         <span className="text-accent font-semibold tracking-widest uppercase text-sm">
    //           Our Story
    //         </span>
    //         <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-4">
    //           A Journey of <span className="text-gradient-gold">Purpose</span>
    //         </h2>
    //       </div>

    //       {/* Story Glass Panel */}
    //       <motion.div
    //         initial={{ opacity: 0, y: 30 }}
    //         animate={isInView ? { opacity: 1, y: 0 } : {}}
    //         transition={{ duration: 0.7, delay: 0.2 }}
    //         className="glass-card-solid rounded-2xl p-8 md:p-12"
    //       >
    //         <div>
    //           <div className="prose prose-lg max-w-none">
    //             <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
    //               In <span className="text-accent font-semibold">2008</span>, a vision was born in the heart of Bamenda, 
    //               Cameroon—a dream to create an educational institution where faith and knowledge would walk hand in hand, 
    //               shaping not just minds, but hearts and souls.
    //             </p>
                
    //             <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
    //               <span className="font-serif font-semibold text-foreground">Calvary Bible College</span> opened its doors 
    //               with a singular mission: to train servant-leaders who would carry the light of Christ into every corner 
    //               of society. What began as a humble theological institution soon blossomed into something far greater.
    //             </p>

    //             <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
    //               Recognizing the need to nurture young minds from their earliest years, we established 
    //               <span className="font-serif font-semibold text-foreground"> Calvary Arrows Nursery & Primary School</span> in 
    //               <span className="text-accent font-semibold"> 2012</span>. Here, children discover the joy of learning 
    //               in an environment where Christian values are woven into every lesson, every interaction, and every moment 
    //               of discovery.
    //             </p>

    //             <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
    //               Our journey continued to expand as we answered yet another calling. In 
    //               <span className="text-accent font-semibold"> 2022</span>, 
    //               <span className="font-serif font-semibold text-foreground"> Calvary Arrows Higher Teacher Training College</span> was 
    //               established—a testament to our commitment to raising educators who will multiply our impact for generations 
    //               to come.
    //             </p>

    //             <p className="text-lg md:text-xl text-foreground leading-relaxed font-medium">
    //               Today, Calvary Educational Establishment stands as a beacon of hope, faith, and excellence in Bamenda. 
    //               Our three institutions work in harmony, united by one purpose: to develop disciplined, competent, and 
    //               courageous leaders who will transform their communities and the world.
    //             </p>
    //           </div>
    //           <img src={aboutHero} alt="Calvary Educational community" className="w-full h-100 object-cover rounded-lg mb-6" />
    //         </div>
            
    //       </motion.div>
    //     </motion.div>
    //   </div>
    // </section>
     <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_1px_1px,_hsl(var(--navy))_1px,_transparent_0)] bg-[length:32px_32px]" />

      <div className="section-container relative z-10 pt-12">

        {/* Mission & Vision Cards */}
        {/*  */}

        <div className="grid grid-cols-2 lg:grid-cols-2 gap-6">
          <div>
            <div>
               <div className="prose prose-lg max-w-none">
                 <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                   In <span className="text-accent font-semibold">2008</span>, a vision was born in the heart of Bamenda, 
                   Cameroon—a dream to create an educational institution where faith and knowledge would walk hand in hand, 
                   shaping not just minds, but hearts and souls.
                 </p>
                
                 <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                   <span className="font-serif font-semibold text-foreground">Calvary Bible College</span> opened its doors 
                   with a singular mission: to train servant-leaders who would carry the light of Christ into every corner 
                   of society. What began as a humble theological institution soon blossomed into something far greater.
                 </p>

                 <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                   Recognizing the need to nurture young minds from their earliest years, we established 
                   <span className="font-serif font-semibold text-foreground"> Calvary Arrows Nursery & Primary School</span> in 
                   <span className="text-accent font-semibold"> 2012</span>. Here, children discover the joy of learning 
                   in an environment where Christian values are woven into every lesson, every interaction, and every moment 
                   of discovery.
                 </p>

                 <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                   Our journey continued to expand as we answered yet another calling. In 
                   <span className="text-accent font-semibold"> 2022</span>, 
                   <span className="font-serif font-semibold text-foreground"> Calvary Arrows Higher Teacher Training College</span> was 
                   established—a testament to our commitment to raising educators who will multiply our impact for generations 
                   to come.
                 </p>

                 <p className="text-lg md:text-xl text-foreground leading-relaxed font-medium">
                   Today, Calvary Educational Establishment stands as a beacon of hope, faith, and excellence in Bamenda. 
                   Our three institutions work in harmony, united by one purpose: to develop disciplined, competent, and 
                   courageous leaders who will transform their communities and the world.
                 </p>

                 <p className="text-lg md:text-xl text-foreground leading-relaxed font-medium">
                   all trainings are AFFILIATED to government accredited programs and certificates are awarded by the university of Bamenda
                 </p>
               </div>
            </div>
          </div>
          <div>
            <img src={aboutHero} alt="Calvary Educational community" className="w-full h-100 object-cover rounded-lg mb-6" />
          </div>
        </div>
      </div>
    </section>
  );
};

// Mission & Vision Section
const MissionVision = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const cards = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To provide Christ-centered education that fosters spiritual growth, academic excellence, and community enrichment—equipping students with the knowledge, skills, and character to serve God and humanity.",
      gradient: "from-navy to-navy-light"
    },
    {
      icon: Sparkles,
      title: "Our Vision",
      description: "To be a leading institution in Cameroon and beyond, recognized for developing disciplined, competent, and courageous leaders who transform their communities through faith, knowledge, and service.",
      gradient: "from-accent to-gold-dark"
    }
  ];

  const values = [
    { icon: Heart, title: "Faith", description: "Christ at the center of all we do" },
    { icon: BookOpen, title: "Excellence", description: "Pursuing the highest standards" },
    { icon: Users, title: "Community", description: "Nurturing belonging and support" },
    { icon: GraduationCap, title: "Service", description: "Equipping leaders who serve" }
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-cream-dark relative overflow-hidden">
      <WaveDivider position="top" fillColor="hsl(var(--background))" />
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_1px_1px,_hsl(var(--navy))_1px,_transparent_0)] bg-[length:32px_32px]" />

      <div className="section-container relative z-10 pt-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold tracking-widest uppercase text-sm">
            Our Purpose
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-4">
            Guided by <span className="text-gradient-gold">Faith & Vision</span>
          </h2>
        </motion.div>

        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className={`relative h-full rounded-2xl bg-gradient-to-br ${card.gradient} p-8 md:p-10 text-primary-foreground overflow-hidden shadow-[var(--shadow-elevated)] hover:shadow-2xl transition-all duration-500`}>
                {/* Glow Effect */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6">
                    <card.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4">
                    {card.title}
                  </h3>
                  <p className="text-lg text-primary-foreground/90 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
            Our Core Values
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              className="glass-card-solid rounded-xl p-6 text-center hover:shadow-[var(--shadow-gold)] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <value.icon className="w-6 h-6 text-accent" />
              </div>
              <h4 className="font-serif font-semibold text-foreground mb-2">
                {value.title}
              </h4>
              <p className="text-sm text-muted-foreground">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <WaveDivider position="bottom" fillColor="hsl(var(--navy))" />
    </section>
  );
};

// Growth Timeline Section
const GrowthTimeline = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const milestones = [
    {
      year: "2008",
      title: "Calvary Bible College",
      description: "Our journey began with the founding of Calvary Bible College, dedicated to training Christian leaders and pastors.",
      icon: BookOpen
    },
    {
      year: "2012",
      title: "Nursery & Primary School",
      description: "Calvary Arrows Nursery & Primary School was established to nurture young minds in faith and academics from their earliest years.",
      icon: Heart
    },
    {
      year: "2022",
      title: "Teacher Training College",
      description: "Calvary Arrows Higher Teacher Training College opened to prepare the next generation of Christian educators.",
      icon: GraduationCap
    }
  ];

  return (
    <section ref={ref} className="py-24 md:py-36 bg-navy relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
          className="absolute top-1/3 left-1/4 w-80 h-80 bg-accent rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.1, 0.15] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-gold-light rounded-full blur-3xl"
        />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold tracking-widest uppercase text-sm">
            Our Journey
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mt-4">
            Growing in <span className="text-gradient-gold">Faith & Impact</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent/30 transform md:-translate-x-1/2" />

          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.3 }}
              className={`relative flex items-center mb-16 last:mb-0 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-accent rounded-full transform -translate-x-1/2 shadow-[var(--shadow-gold)] z-10">
                <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-30" />
              </div>

              {/* Year Badge - Mobile */}
              <div className="absolute left-0 md:hidden">
                <span className="text-accent font-bold text-sm">{milestone.year}</span>
              </div>

              {/* Content Card */}
              <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <div className="glass-card rounded-2xl p-6 md:p-8 hover:shadow-[var(--shadow-gold)] transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                      <milestone.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <span className="hidden md:block text-accent font-bold text-lg">{milestone.year}</span>
                      <h3 className="font-serif font-bold text-xl text-primary-foreground">
                        {milestone.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>

              {/* Empty space for alternating layout */}
              <div className="hidden md:block md:w-5/12" />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-20"
        >
          <p className="text-xl text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
            Join us as we continue to write this story of faith, excellence, and transformation.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center gap-2 bg-accent hover:bg-gold-dark text-accent-foreground font-semibold px-8 py-4 rounded-xl shadow-[var(--shadow-gold)] hover:shadow-lg transition-all duration-300"
          >
            Begin Your Journey
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
