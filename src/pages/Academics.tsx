// import { useRef } from "react";
// import { motion, useScroll, useTransform, useInView } from "framer-motion";
// import {
//   BookOpen, Heart, Lightbulb, Users, Target, Star,
//   GraduationCap, School, Cross, Compass, Shield,
//   Brain, Sparkles, BookMarked, PenTool, Globe,
//   ArrowRight, CheckCircle2
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import WaveDivider from "@/components/WaveDivider";
// import academicsHeroImg from "@/assets/academics-hero.jpg";
// import bible from "@/assets/images/bible.jpg";
// import arrow from "@/assets/images/arrow.jpg";
// import teachers from "@/assets/images/teachers.jpg";

// /* ─────────────────── Hero ─────────────────── */
// const AcademicsHero = () => {
//   const heroRef = useRef<HTMLDivElement>(null);
//   const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
//   const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
//   const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

//   return (
//     <section ref={heroRef} className="relative h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden">
//       <motion.div className="absolute inset-0 z-0" style={{ y }}>
//         <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/90 via-navy/80 to-navy-dark/90 z-10" />
//         <img src={academicsHeroImg} alt="" className="w-full h-[130%] object-cover" aria-hidden />
//       </motion.div>
//       <motion.div style={{ opacity }} className="relative z-20 text-center section-container">
//         <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-block text-accent font-semibold tracking-widest uppercase text-sm mb-4">
//           Academics & Programs
//         </motion.span>
//         <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground leading-tight">
//           Education with <span className="text-gradient-gold">Purpose</span>
//         </motion.h1>
//         <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-5 text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
//           Rigorous academics anchored in faith, designed to nurture the whole person — mind, character, and spirit.
//         </motion.p>
//       </motion.div>
//       <WaveDivider position="bottom" fillColor="hsl(var(--background))" />
//     </section>
//   );
// };

// /* ─────────────────── Philosophy Pillars ─────────────────── */
// const philosophyPillars = [
//   {
//     icon: Compass,
//     title: "Academic Philosophy",
//     description: "We believe education is more than content delivery — it is the intentional formation of minds that think critically, hearts that feel deeply, and hands that serve faithfully. Our curriculum integrates faith and learning at every level.",
//     points: [
//       "Christ-centered curriculum design",
//       "Critical thinking and problem-solving emphasis",
//       "Integration of faith across all subjects",
//       "Holistic development of every learner"
//     ]
//   },
//   {
//     icon: Brain,
//     title: "Teaching Approach",
//     description: "Our educators combine modern, evidence-based pedagogy with a deeply personal commitment to each student's growth. We use interactive, student-centered methods that engage curiosity and build lasting understanding.",
//     points: [
//       "Interactive and student-centered methods",
//       "Mentorship-driven relationships",
//       "Project-based and experiential learning",
//       "Continuous assessment and feedback"
//     ]
//   },
//   {
//     icon: Shield,
//     title: "Spiritual & Moral Formation",
//     description: "Character is at the heart of everything we do. Through daily devotions, chapel services, community service, and mentorship, we cultivate integrity, compassion, and courage in every student.",
//     points: [
//       "Daily devotions and chapel services",
//       "Structured character education program",
//       "Community service and outreach",
//       "Mentorship and pastoral care"
//     ]
//   }
// ];

// const PhilosophySection = () => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-80px" });

//   return (
//     <section ref={ref} className="relative py-20 md:py-28 bg-background overflow-hidden">
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-1/4 -right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
//         <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-navy/5 rounded-full blur-3xl" />
//       </div>

//       <div className="section-container relative z-10">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <span className="text-accent font-semibold tracking-widest uppercase text-sm">Our Foundation</span>
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-4">
//             How We <span className="text-gradient-gold">Educate</span>
//           </h2>
//           <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
//             Three interconnected pillars guide every classroom, every lesson, and every relationship at Calvary.
//           </p>
//         </motion.div>

//         <div className="grid md:grid-cols-3 gap-8">
//           {philosophyPillars.map((pillar, index) => (
//             <motion.div
//               key={pillar.title}
//               initial={{ opacity: 0, y: 40 }}
//               animate={isInView ? { opacity: 1, y: 0 } : {}}
//               transition={{ delay: index * 0.15, duration: 0.6 }}
//               whileHover={{ y: -6, transition: { duration: 0.3 } }}
//               className="group"
//             >
//               <div className="glass-card-solid rounded-2xl p-8 h-full flex flex-col border-2 border-transparent hover:border-accent/20 transition-all duration-300 hover:shadow-[var(--shadow-elevated)]">
//                 <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-navy to-navy-light flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
//                   <pillar.icon className="w-7 h-7 text-primary-foreground" />
//                 </div>
//                 <h3 className="text-xl font-serif font-bold text-foreground mb-3">{pillar.title}</h3>
//                 <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">{pillar.description}</p>
//                 <ul className="space-y-2.5">
//                   {pillar.points.map((point) => (
//                     <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
//                       <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
//                       <span>{point}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────── Programs by Institution ─────────────────── */
// interface Program {
//   name: string;
//   duration: string;
//   description: string;
// }

// interface InstitutionPrograms {
//   id: string;
//   name: string;
//   icon: typeof BookOpen;
//   tagline: string;
//   gradient: string;
//   programs: Program[];
//   iconImage: string;
// }

// const institutionPrograms: InstitutionPrograms[] = [
//   {
//     id: "bible-college",
//     name: "Calvary Bible College",
//     icon: BookOpen,
//     tagline: "Theological depth for effective ministry",
//     gradient: "from-navy to-navy-light",
//     iconImage: bible,
//     programs: [
//       { name: "Certificate in Theology", duration: "1 Year", description: "Foundational course covering Old and New Testament studies, systematic theology, and practical ministry skills." },
//       { name: "Diploma in Pastoral Studies", duration: "2 Years", description: "Advanced training in pastoral care, homiletics, church planting, and leadership for ministry contexts." },
//       { name: "Diploma in Christian Education", duration: "2 Years", description: "Equipping educators to teach in church and community settings with sound biblical and pedagogical foundations." },
//       { name: "Bachelor of Theology (B.Th.)", duration: "3 Years", description: "Comprehensive theological education covering biblical languages, church history, ethics, and missiology." }
//     ]
//   },
//   {
//     id: "primary-school",
//     name: "Calvary Arrows Nursery & Primary School",
//     icon: School,
//     tagline: "Building strong foundations with love and learning",
//     gradient: "from-accent to-gold-dark",
//     iconImage: arrow,
//     programs: [
//       { name: "Nursery Section", duration: "Ages 2–5", description: "Play-based, nurturing environment where young children develop social, motor, and pre-literacy skills in a safe setting." },
//       { name: "Lower Primary (Class 1–3)", duration: "Ages 6–8", description: "Structured literacy, numeracy, and discovery learning with strong emphasis on character formation and spiritual values." },
//       { name: "Upper Primary (Class 4–6)", duration: "Ages 9–11", description: "Deepened academic content in English, French, mathematics, science, and social studies with preparation for national exams." },
//       { name: "Extracurricular Activities", duration: "All Ages", description: "Sports, arts, music, drama, and community service projects that develop well-rounded, confident individuals." }
//     ]
//   },
//   {
//     id: "teacher-college",
//     name: "Calvary Arrows Higher Teacher Training College",
//     icon: GraduationCap,
//     tagline: "Producing educators who transform classrooms",
//     gradient: "from-navy-light to-navy",
//     iconImage: teachers,
//     programs: [
//       { name: "Grade I Teacher's Certificate", duration: "2 Years", description: "Professional training for primary school teaching, covering pedagogy, subject methodology, and classroom management." },
//       { name: "Diploma in Education (DIPE I)", duration: "3 Years", description: "Advanced teaching qualification with specialization in specific subject areas and modern teaching techniques." },
//       { name: "Teaching Practice & Internship", duration: "Ongoing", description: "Supervised classroom experience in partner schools, building real-world competence and professional confidence." },
//       { name: "Continuing Professional Development", duration: "Flexible", description: "Workshops and seminars for practicing teachers to stay current with educational innovations and best practices." }
//     ]
//   }
// ];

// const ProgramCard = ({ program, index, isInView }: { program: Program; index: number; isInView: boolean }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 20 }}
//     animate={isInView ? { opacity: 1, y: 0 } : {}}
//     transition={{ delay: 0.1 * index, duration: 0.5 }}
//     whileHover={{ y: -4, transition: { duration: 0.25 } }}
//     className="bg-secondary/60 backdrop-blur-sm rounded-xl p-6 border border-border/50 hover:border-accent/30 hover:shadow-[var(--shadow-soft)] transition-all duration-300"
//   >
//     <div className="flex items-start justify-between mb-3">
//       <h4 className="text-lg font-serif font-bold text-foreground leading-snug pr-4">{program.name}</h4>
//       <span className="shrink-0 text-xs font-semibold bg-accent/15 text-accent rounded-full px-3 py-1 whitespace-nowrap">
//         {program.duration}
//       </span>
//     </div>
//     <p className="text-muted-foreground text-sm leading-relaxed">{program.description}</p>
//   </motion.div>
// );

// const InstitutionProgramGroup = ({ institution, index }: { institution: InstitutionPrograms; index: number }) => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-60px" });
//   const isEven = index % 2 === 0;

//   return (
//     <section
//       ref={ref}
//       className={`relative py-20 md:py-24 overflow-hidden ${isEven ? "bg-background" : "bg-gradient-to-b from-cream-dark to-background"}`}
//     >
//       {isEven && <WaveDivider position="top" fillColor="hsl(var(--cream-dark))" />}
//       {!isEven && <WaveDivider position="top" fillColor="hsl(var(--background))" />}

//       <div className="section-container relative z-10 pt-8">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.6 }}
//           className="flex flex-col md:flex-row md:items-center gap-5 mb-12"
//         >
//           {/* <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${institution.gradient} flex items-center justify-center shadow-lg shrink-0`}>
//             <institution.icon className="w-8 h-8 text-primary-foreground" />
//           </div> */}
//           <img src={institution.iconImage} alt={institution.name} className="w-16 h-16 object-contain shrink-0" />
//           <div>
//             <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground">{institution.name}</h3>
//             <p className="text-muted-foreground mt-1 text-lg">{institution.tagline}</p>
//           </div>
//         </motion.div>

//         {/* Programs Grid */}
//         <div className="grid md:grid-cols-2 gap-6">
//           {institution.programs.map((program, i) => (
//             <ProgramCard key={program.name} program={program} index={i} isInView={isInView} />
//           ))}
//         </div>

//         {/* CTA */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={isInView ? { opacity: 1 } : {}}
//           transition={{ delay: 0.5, duration: 0.5 }}
//           className="mt-10 flex flex-col sm:flex-row gap-4"
//         >
//           <Button className="bg-accent hover:bg-gold-dark text-accent-foreground font-semibold px-6 rounded-lg shadow-[var(--shadow-gold)] hover:shadow-lg transition-all duration-300 group">
//             Apply to {institution.name.split(" ").slice(0, 2).join(" ")}
//             <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
//           </Button>
//           <Button variant="outline" className="border-border text-foreground hover:bg-secondary font-semibold px-6 rounded-lg transition-all duration-300">
//             Download Prospectus
//           </Button>
//         </motion.div>
//       </div>

//       {/* {index < institutionPrograms.length - 1 && (
//         <WaveDivider position="top" fillColor={isEven ? "hsl(var(--cream-dark))" : "hsl(var(--background))"} />
//       )} */}
//     </section>
//   );
// };

// /* ─────────────────── Why Choose Us ─────────────────── */
// const whyChooseUs = [
//   { icon: Star, title: "Academic Excellence", description: "Consistently high pass rates and well-prepared graduates across all three institutions." },
//   { icon: Heart, title: "Christ-Centered Values", description: "Every program is anchored in biblical truth and moral integrity." },
//   { icon: Users, title: "Small Class Sizes", description: "Personalized attention ensuring every student is known, supported, and challenged." },
//   { icon: Target, title: "Practical Training", description: "Hands-on experience, internships, and real-world application in every program." },
//   { icon: Globe, title: "Community Impact", description: "Graduates who serve and transform their communities with competence and compassion." },
//   { icon: Sparkles, title: "Holistic Development", description: "Academics, sports, arts, and spiritual life — developing the whole person." }
// ];

// const WhyChooseSection = () => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-80px" });

//   return (
//     <section ref={ref} className="relative py-20 md:py-28 bg-navy overflow-hidden">
//       {/* <WaveDivider position="bottom" fillColor="hsl(var(--background))" /> */}

//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
//       </div>

//       <div className="section-container relative z-10 pt-8">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <span className="text-accent font-semibold tracking-widest uppercase text-sm">The Calvary Difference</span>
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mt-4">
//             Why Families <span className="text-gradient-gold">Choose Us</span>
//           </h2>
//           <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto">
//             Parents and students trust Calvary because of our unwavering commitment to excellence in education and character.
//           </p>
//         </motion.div>

//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {whyChooseUs.map((item, index) => (
//             <motion.div
//               key={item.title}
//               initial={{ opacity: 0, y: 30 }}
//               animate={isInView ? { opacity: 1, y: 0 } : {}}
//               transition={{ delay: index * 0.1, duration: 0.5 }}
//               whileHover={{ y: -4, transition: { duration: 0.25 } }}
//               className="glass-card rounded-xl p-6 border border-primary-foreground/10 hover:border-accent/30 transition-all duration-300"
//             >
//               <div className="w-12 h-12 rounded-lg bg-accent/15 flex items-center justify-center mb-4">
//                 <item.icon className="w-6 h-6 text-accent" />
//                 {/* <img src={academicsHeroImg} alt="" width={48} height={48} /> */}
//               </div>
//               <h4 className="text-lg font-serif font-bold text-primary-foreground mb-2">{item.title}</h4>
//               <p className="text-primary-foreground/70 text-sm leading-relaxed">{item.description}</p>
//             </motion.div>
//           ))}
//         </div>

//         {/* Bottom CTA */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ delay: 0.6, duration: 0.5 }}
//           className="text-center mt-14"
//         >
//           <Button className="bg-accent hover:bg-gold-dark text-accent-foreground font-semibold px-8 py-3 rounded-lg shadow-[var(--shadow-gold)] hover:shadow-lg transition-all duration-300 text-base group">
//             Start Your Application
//             <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
//           </Button>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────── Page ─────────────────── */
// const Academics = () => {
//   return (
//     <div className="scroll-smooth">
//       <Header />
//       <main>
//         <AcademicsHero />
//         <PhilosophySection />
//         {institutionPrograms.map((inst, i) => (
//           <InstitutionProgramGroup key={inst.id} institution={inst} index={i} />
//         ))}
//         <WhyChooseSection />
//       </main>
//       <Footer />
//     </div>
//   );
// };

// export default Academics;


import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import {
  BookOpen, Heart, Lightbulb, Users, Target, Star,
  GraduationCap, School, Cross, Compass, Shield,
  Brain, Sparkles, BookMarked, PenTool, Globe,
  ArrowRight, CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WaveDivider from "@/components/WaveDivider";
import academicsHeroImg from "@/assets/academics-hero.jpg";
import bible from "@/assets/images/bible.jpg";
import arrow from "@/assets/images/arrow.jpg";
import teachers from "@/assets/images/teachers.jpg";

/* ─────────────────── Hero ─────────────────── */
const AcademicsHero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={heroRef} className="relative h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/90 via-navy/80 to-navy-dark/90 z-10" />
        <img src={academicsHeroImg} alt="" className="w-full h-[130%] object-cover" aria-hidden />
      </motion.div>
      <motion.div style={{ opacity }} className="relative z-20 text-center section-container">
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-block text-accent font-semibold tracking-widest uppercase text-sm mb-4">
          Academics & Programs
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground leading-tight">
          Education with <span className="text-gradient-gold">Purpose</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-5 text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
          Rigorous academics anchored in faith, designed to nurture the whole person — mind, character, and spirit.
        </motion.p>
      </motion.div>
      <WaveDivider position="bottom" fillColor="hsl(var(--background))" />
    </section>
  );
};

/* ─────────────────── Philosophy Pillars ─────────────────── */
const philosophyPillars = [
  {
    icon: Compass,
    title: "Academic Philosophy",
    description: "We believe education is more than content delivery — it is the intentional formation of minds that think critically, hearts that feel deeply, and hands that serve faithfully. Our curriculum integrates faith and learning at every level.",
    points: [
      "Christ-centered curriculum design",
      "Critical thinking and problem-solving emphasis",
      "Integration of faith across all subjects",
      "Holistic development of every learner"
    ]
  },
  {
    icon: Brain,
    title: "Teaching Approach",
    description: "Our educators combine modern, evidence-based pedagogy with a deeply personal commitment to each student's growth. We use interactive, student-centered methods that engage curiosity and build lasting understanding.",
    points: [
      "Interactive and student-centered methods",
      "Mentorship-driven relationships",
      "Project-based and experiential learning",
      "Continuous assessment and feedback"
    ]
  },
  {
    icon: Shield,
    title: "Spiritual & Moral Formation",
    description: "Character is at the heart of everything we do. Through daily devotions, chapel services, community service, and mentorship, we cultivate integrity, compassion, and courage in every student.",
    points: [
      "Daily devotions and chapel services",
      "Structured character education program",
      "Community service and outreach",
      "Mentorship and pastoral care"
    ]
  }
];

const PhilosophySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-background overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-navy/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold tracking-widest uppercase text-sm">Our Foundation</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-4">
            How We <span className="text-gradient-gold">Educate</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Three interconnected pillars guide every classroom, every lesson, and every relationship at Calvary.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {philosophyPillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="glass-card-solid rounded-2xl p-8 h-full flex flex-col border-2 border-transparent hover:border-accent/20 transition-all duration-300 hover:shadow-[var(--shadow-elevated)]">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-navy to-navy-light flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <pillar.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-3">{pillar.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">{pillar.description}</p>
                <ul className="space-y-2.5">
                  {pillar.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────── Programs by Institution ─────────────────── */
interface Program {
  name: string;
  duration: string;
  description: string;
  one: string;
  two: string;
  three: string;
  four: string;
  five: string;
  six: string;
  seven: string;
  eight: string;
}

interface InstitutionPrograms {
  id: string;
  name: string;
  icon: typeof BookOpen;
  tagline: string;
  gradient: string;
  programs: Program[];
  iconImage: string;
}

const institutionPrograms: InstitutionPrograms[] = [
  {
    id: "bible-college",
    name: "Calvary Bible College",
    icon: BookOpen,
    tagline: "Theological depth for effective ministry",
    gradient: "from-navy to-navy-light",
    iconImage: bible,
    programs: [
      { 
        name: "Certificate in Theology", 
        duration: "1 Year", 
        description: "Foundational course covering Old and New Testament studies, systematic theology, and practical ministry skills.",
         one: "",
        two: "",
        three: "",
        four: "",
        five: "",
        six: "",
        seven: "",
        eight: "", 
    },  
      { 
        name: "Diploma in Pastoral Studies", 
        duration: "2 Years", 
        description: "Advanced training in pastoral care, homiletics, church planting, and leadership for ministry contexts.",
        one: "",
        two: "",
        three: "",
        four: "",
        five: "",
        six: "",
        seven: "",
        eight: "",  
    },
      { 
        name: "Diploma in Christian Education", 
        duration: "2 Years", 
        description: "Equipping educators to teach in church and community settings with sound biblical and pedagogical foundations.",
        one: "",
        two: "",
        three: "",
        four: "",
        five: "",
        six: "",
        seven: "",
        eight: "", 
    },
      { 
        name: "Bachelor of Theology (B.Th.)", 
        duration: "3 Years", 
        description: "Comprehensive theological education covering biblical languages, church history, ethics, and missiology.",
        one: "",
        two: "",
        three: "",
        four: "",
        five: "",
        six: "",
        seven: "",
        eight: "",  
    }
    ]
  },
  {
    id: "primary-school",
    name: "Calvary Arrows Nursery & Primary School",
    icon: School,
    tagline: "Building strong foundations with love and learning",
    gradient: "from-accent to-gold-dark",
    iconImage: arrow,
    programs: [
      { 
        name: "Nursery Section", 
        duration: "Ages 2–5", 
        description: "Play-based, nurturing environment where young children develop social, motor, and pre-literacy skills in a safe setting.",
        one: "",
        two: "",
        three: "",
        four: "",
        five: "",
        six: "",
        seven: "",
        eight: "",  
    },
      { 
        name: "Lower Primary (Class 1–3)", 
        duration: "Ages 6–8", 
        description: "Structured literacy, numeracy, and discovery learning with strong emphasis on character formation and spiritual values.",
        one: "",
        two: "",
        three: "",
        four: "",
        five: "",
        six: "",
        seven: "",
        eight: "",  
    },
      { 
        name: "Upper Primary (Class 4–6)", 
        duration: "Ages 9–11", 
        description: "Deepened academic content in English, French, mathematics, science, and social studies with preparation for national exams.",
        one: "",
        two: "",
        three: "",
        four: "",
        five: "",
        six: "",
        seven: "",
        eight: "",  
    },
      { 
        name: "Extracurricular Activities", 
        duration: "All Ages", 
        description: "Sports, arts, music, drama, and community service projects that develop well-rounded, confident individuals.",
        one: "",
        two: "",
        three: "",
        four: "",
        five: "",
        six: "",
        seven: "",
        eight: "", 
    }
    ]
  },
  {
    id: "teacher-college",
    name: "Calvary Arrows Higher Teacher Training College",
    icon: GraduationCap,
    tagline: "Producing educators who transform classrooms",
    gradient: "from-navy-light to-navy",
    iconImage: teachers,
    programs: [
       { 
        name: "Grade One Teacher Certificate", 
        duration: "1 Year", 
        description: "Focus: Foundational skills for early childhood education.",
        one: "Introduction to Teaching",
        two: "Child Development",
        three: "Language Arts",
        four: "Mathematics Foundations",
        five: "Classroom Management",
        six: "Creative Arts in Education",
        seven: "Physical Education",
        eight: "Health and Hygiene Education",
    },
      { 
        name: "Higher National Diploma (HND) in Didactics, Curriculum Development, and Teaching", 
        duration: "2 Years", 
        description: "Focus: Advanced techniques and methods for effective teaching.",
        one: "Foundations of Didactics",
        two: "Curriculum Design and Development",
        three: "Teaching Methodologies",
        four: "Assessment and Evaluation Techniques",
        five: "Educational Psychology",
        six: "Special Needs Education",
        seven: "Educational Technology",
        eight: "Professional Ethics in Teaching", 
    },
      { 
        name: "Bachelor of Science in Education", 
        duration: "2 Years", 
        description: "Focus: Comprehensive understanding of educational theories and practices.",
        one: "Advanced Pedagogy",
        two: "Curriculum Theory and Practice",
        three: "Guidance and Counseling",
        four: "Measurement and Evaluation",
        five: "Instructional Design",
        six: "Educational Administration",
        seven: "Research Methods in Education",
        eight: "Inclusive Education Strategies", 
    }, 
      { 
        name: "Master of Science in Education (M.Ed.)", 
        duration: "3 Years", 
        description: "Focus: Specialization and leadership in educational settings.",
        one: "Educational Leadership and Management",
        two: "Curriculum and Instructional Leadership",
        three: "Advanced Research Methods",
        four: "Policy Analysis in Education",
        five: "Comparative Education",
        six: "Social Justice in Education",
        seven: "Thesis Research or Capstone Project",
        eight: "", 
    },
    { 
        name: "Doctor of Philosophy (PhD) in Education", 
        duration: "3 Years", 
        description: "Focus: Original research and advanced scholarship in education.",
        one: "Theories of Education and Learning",
        two: "Quantitative and Qualitative Research Methods",
        three: "Philosophy of Education",
        four: "Advanced Topics in Special Needs Education",
        five: "Global Education Policies",
        six: "Dissertation Research",
        seven: "Academic Writing for Publication",
        eight: "", 
    },
    ]
  }
];

const ProgramCard = ({ program, index, isInView }: { program: Program; index: number; isInView: boolean }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ delay: 0.1 * index, duration: 0.5 }}
    whileHover={{ y: -4, transition: { duration: 0.25 } }}
    className="bg-secondary/60 backdrop-blur-sm rounded-xl p-6 border border-border/50 hover:border-accent/30 hover:shadow-[var(--shadow-soft)] transition-all duration-300"
  >
    <div className="flex items-start justify-between mb-3">
      <h4 className="text-lg font-serif font-bold text-foreground leading-snug pr-4">{program.name}</h4>
      <span className="shrink-0 text-xs font-semibold bg-accent/15 text-accent rounded-full px-3 py-1 whitespace-nowrap">
        {program.duration}
      </span>
    </div>
    <p className="text-muted-foreground text-sm leading-relaxed">{program.description}</p>
    <div>
        <ul className="mt-4 space-y-1.5">
          <li>{program.one}.</li>
          <li>{program.two}.</li>
          <li>{program.three}.</li>
          <li>{program.four}.</li>
          <li>{program.five}.</li>
          <li>{program.six}.</li>
          <li>{program.seven}.</li>
          <li>{program.eight}.</li>
        </ul>
    </div>
  </motion.div>
);

const InstitutionProgramGroup = ({ institution, index }: { institution: InstitutionPrograms; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const isEven = index % 2 === 0;

  return (
    <section
      ref={ref}
      className={`relative py-20 md:py-24 overflow-hidden ${isEven ? "bg-background" : "bg-gradient-to-b from-cream-dark to-background"}`}
    >
      {isEven && <WaveDivider position="top" fillColor="hsl(var(--cream-dark))" />}
      {!isEven && <WaveDivider position="top" fillColor="hsl(var(--background))" />}

      <div className="section-container relative z-10 pt-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-center gap-5 mb-12"
        >
          {/* <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${institution.gradient} flex items-center justify-center shadow-lg shrink-0`}>
            <institution.icon className="w-8 h-8 text-primary-foreground" />
          </div> */}
          <img src={institution.iconImage} alt={institution.name} className="w-16 h-16 object-contain shrink-0" />
          <div>
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground">{institution.name}</h3>
            <p className="text-muted-foreground mt-1 text-lg">{institution.tagline}</p>
          </div>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {institution.programs.map((program, i) => (
            <ProgramCard key={program.name} program={program} index={i} isInView={isInView} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <Button className="bg-accent hover:bg-gold-dark text-accent-foreground font-semibold px-6 rounded-lg shadow-[var(--shadow-gold)] hover:shadow-lg transition-all duration-300 group">
            Apply to {institution.name.split(" ").slice(0, 2).join(" ")}
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="outline" className="border-border text-foreground hover:bg-secondary font-semibold px-6 rounded-lg transition-all duration-300">
            Download Prospectus
          </Button>
        </motion.div>
      </div>

      {/* {index < institutionPrograms.length - 1 && (
        <WaveDivider position="top" fillColor={isEven ? "hsl(var(--cream-dark))" : "hsl(var(--background))"} />
      )} */}
    </section>
  );
};

/* ─────────────────── Why Choose Us ─────────────────── */
const whyChooseUs = [
  { icon: Star, title: "Academic Excellence", description: "Consistently high pass rates and well-prepared graduates across all three institutions." },
  { icon: Heart, title: "Christ-Centered Values", description: "Every program is anchored in biblical truth and moral integrity." },
  { icon: Users, title: "Small Class Sizes", description: "Personalized attention ensuring every student is known, supported, and challenged." },
  { icon: Target, title: "Practical Training", description: "Hands-on experience, internships, and real-world application in every program." },
  { icon: Globe, title: "Community Impact", description: "Graduates who serve and transform their communities with competence and compassion." },
  { icon: Sparkles, title: "Holistic Development", description: "Academics, sports, arts, and spiritual life — developing the whole person." }
];

const WhyChooseSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-navy overflow-hidden">
      {/* <WaveDivider position="bottom" fillColor="hsl(var(--background))" /> */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold tracking-widest uppercase text-sm">The Calvary Difference</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mt-4">
            Why Families <span className="text-gradient-gold">Choose Us</span>
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            Parents and students trust Calvary because of our unwavering commitment to excellence in education and character.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="glass-card rounded-xl p-6 border border-primary-foreground/10 hover:border-accent/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/15 flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-accent" />
                {/* <img src={academicsHeroImg} alt="" width={48} height={48} /> */}
              </div>
              <h4 className="text-lg font-serif font-bold text-primary-foreground mb-2">{item.title}</h4>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center mt-14"
        >
          <Button className="bg-accent hover:bg-gold-dark text-accent-foreground font-semibold px-8 py-3 rounded-lg shadow-[var(--shadow-gold)] hover:shadow-lg transition-all duration-300 text-base group">
            Start Your Application
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

/* ─────────────────── Page ─────────────────── */
const Programs = () => {
  return (
    <div className="scroll-smooth">
      <Header />
      <main>
        <AcademicsHero />
        <PhilosophySection />
        {institutionPrograms.map((inst, i) => (
          <InstitutionProgramGroup key={inst.id} institution={inst} index={i} />
        ))}
        <WhyChooseSection />
      </main>
      <Footer />
    </div>
  );
};

export default Programs;
