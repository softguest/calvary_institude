import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { BookOpen, School, GraduationCap, Cross, Heart, Users, Star, Target, Lightbulb, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WaveDivider from "@/components/WaveDivider";


import establishImg from "@/assets/images/establish.jpg";
import bibleCollegeImg from "@/assets/images/bible.jpg";
import primarySchoolImg from "@/assets/images/arrow.jpg";
import teacherCollegeImg from "@/assets/images/teachers.jpg";

/* ─── Data ─── */
const institutions = [
  {
    id: "bible-college",
    name: "Calvary Bible College",
    tagline: "Rooted in the Word. Called to Serve.",
    established: 2008,
    icon: BookOpen,
    image: bibleCollegeImg,
    description:
      "Calvary Bible College was the first arm of the Calvary Educational Establishment, founded with a burning desire to equip men and women for the work of ministry. Through rigorous theological training, practical pastoral preparation, and deep spiritual formation, our graduates go on to plant churches, lead communities, and serve the body of Christ across Cameroon and beyond.",
    highlights: [
      { icon: Cross, label: "Theological Training" },
      { icon: Heart, label: "Pastoral Formation" },
      { icon: Users, label: "Ministry Leadership" },
    ],
    gradient: "from-navy-dark via-navy to-navy-light",
    accentBorder: "border-accent",
  },
  {
    id: "primary-school",
    name: "Calvary Arrows Nursery & Primary School",
    tagline: "Nurturing Young Hearts. Building Strong Foundations.",
    established: 2012,
    icon: School,
    image: primarySchoolImg,
    description:
      "Born from a vision to raise children who are spiritually grounded and academically excellent, Calvary Arrows Nursery & Primary School provides a safe, joyful, and enriching environment for our youngest learners. From nursery through primary, every child is nurtured with love, discipline, and discovery — growing in character, confidence, and faith.",
    highlights: [
      { icon: Star, label: "Character Formation" },
      { icon: Lightbulb, label: "Creative Learning" },
      { icon: Heart, label: "Christ-Centered Care" },
    ],
    gradient: "from-accent via-gold-dark to-accent",
    accentBorder: "border-navy",
  },
  {
    id: "teacher-college",
    name: "Calvary Arrows Higher Teacher Training College",
    tagline: "Training Educators. Transforming Classrooms.",
    established: 2022,
    icon: GraduationCap,
    image: teacherCollegeImg,
    description:
      "The newest pillar of the Calvary family, our Higher Teacher Training College was founded to address the critical need for well-trained, values-driven educators in Cameroon. Our students learn modern pedagogy, classroom management, and subject mastery — all anchored in a commitment to moral excellence and community service.",
    highlights: [
      { icon: Target, label: "Modern Pedagogy" },
      { icon: GraduationCap, label: "Professional Excellence" },
      { icon: Users, label: "Community Impact" },
    ],
    gradient: "from-navy-light via-navy to-navy-dark",
    accentBorder: "border-gold-light",
  },
    {
    id: "educational-establishment",
    name: "Calvary Educational Establishment",
    tagline: "Nurturing Young Hearts. Building Strong Foundations.",
    established: 2012,
    icon: School,
    image: establishImg,
    description:
      "Welcome to Calvary Educational Establishment, a place committed to academic excellence, moral integrity, and holistic formation. Our mission is to nurture learners intellectually, spiritually, and socially, equipping them with the knowledge, skills, and values needed to thrive in a changing world.At Calvary, we believe that education goes beyond the classroom. Through dedicated staff, a supportive learning environment, and a strong foundation in discipline and faith, we strive to shape responsible citizens and future leaders.We are delighted to partner with parents and the wider community in this noble task of education. Together, we continue to build a centre of learning where excellence and character walk hand in hand..",
    highlights: [
      { icon: Star, label: "Character Formation" },
      { icon: Lightbulb, label: "Creative Learning" },
      { icon: Heart, label: "Christ-Centered Care" },
    ],
    gradient: "from-accent via-gold-dark to-accent",
    accentBorder: "border-navy",
  },
];

/* ─── Hero ─── */
const InstitutionsHero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={heroRef} className="relative h-[60vh] min-h-[420px] flex items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/90 via-navy/80 to-navy-dark/90 z-10" />
        <img src={bibleCollegeImg} alt="" className="w-full h-[130%] object-cover" aria-hidden />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-20 text-center section-container">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-block text-accent font-semibold tracking-widest uppercase text-sm mb-4"
        >
          Three Pillars · One Purpose
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground leading-tight"
        >
          Our <span className="text-gradient-gold">Institutions</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-5 text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto"
        >
          Each institution is distinct in purpose yet united by a shared commitment to faith, excellence, and community transformation.
        </motion.p>
      </motion.div>

      <WaveDivider position="bottom" fillColor="hsl(var(--background))" />
    </section>
  );
};

/* ─── Single Institution Section ─── */
interface InstitutionSectionProps {
  institution: (typeof institutions)[number];
  index: number;
}

const InstitutionSection = ({ institution, index }: InstitutionSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isReversed = index % 2 !== 0;

  return (
    <section
      ref={ref}
      className={`relative py-20 md:py-28 overflow-hidden ${
        index % 2 === 0 ? "bg-background" : "bg-gradient-to-b from-cream-dark to-background"
      }`}
    >
      {/* Decorative blurs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute w-96 h-96 rounded-full blur-3xl opacity-5 ${isReversed ? "-left-40 top-1/3 bg-accent" : "-right-40 top-1/4 bg-navy"}`} />
      </div>

      <div className="section-container relative z-10">
        <div className={`flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"} gap-12 lg:gap-16 items-center`}>
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: isReversed ? 60 : -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative group">
              <div className={`absolute -inset-3 bg-gradient-to-br ${institution.gradient} rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 blur-sm`} />
              <div className="relative overflow-hidden rounded-2xl shadow-[var(--shadow-elevated)]">
                <img
                  src={institution.image}
                  alt={institution.name}
                  className="w-full h-[320px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Year badge */}
                <div className="absolute top-5 left-5 glass-card rounded-xl px-4 py-2 flex items-center gap-2">
                  <institution.icon className="w-5 h-5 text-accent" />
                  <span className="text-primary-foreground font-serif font-bold text-sm">
                    Est. {institution.established}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: isReversed ? -60 : 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="w-full lg:w-1/2"
          >
            <div className={`glass-card-solid rounded-2xl p-8 md:p-10 border-l-4 ${institution.accentBorder}`}>
              <span className="text-accent font-semibold tracking-widest uppercase text-xs">
                Since {institution.established}
              </span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-foreground mt-3 leading-tight">
                {institution.name}
              </h2>
              <p className="text-muted-foreground italic mt-2 text-lg">{institution.tagline}</p>
              <p className="text-muted-foreground leading-relaxed mt-5">{institution.description}</p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-4 mt-8">
                {institution.highlights.map((h) => (
                  <motion.div
                    key={h.label}
                    whileHover={{ y: -3 }}
                    className="flex items-center gap-2 bg-secondary/80 rounded-lg px-4 py-2.5 text-sm font-medium text-foreground"
                  >
                    <h.icon className="w-4 h-4 text-accent" />
                    {h.label}
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-8">
                <Button className="bg-accent hover:bg-gold-dark text-accent-foreground font-semibold px-6 rounded-lg shadow-[var(--shadow-gold)] hover:shadow-lg transition-all duration-300 group">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave divider between sections (not after last) */}
      {index < institutions.length - 1 && (
        <WaveDivider
          position="bottom"
          fillColor={index % 2 === 0 ? "hsl(var(--cream-dark))" : "hsl(var(--background))"}
        />
      )}
    </section>
  );
};

/* ─── CTA Banner ─── */
const CTABanner = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-navy overflow-hidden">
      <WaveDivider position="top" fillColor="hsl(var(--background))" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10 text-center pt-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent font-semibold tracking-widest uppercase text-sm">
            Begin Your Journey
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mt-4 leading-tight">
            Ready to Join the <span className="text-gradient-gold">Calvary Family?</span>
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            Whether you're seeking theological depth, a nurturing start for your child, or a career in education — we have a place for you.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-accent hover:bg-gold-dark text-accent-foreground font-semibold px-8 py-3 rounded-lg shadow-[var(--shadow-gold)] hover:shadow-lg transition-all duration-300 text-base">
              Apply Now
            </Button>
            <Button
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 py-3 rounded-lg transition-all duration-300 text-base"
            >
              Contact Admissions
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ─── Page ─── */
const Institutions = () => {
  return (
    <div className="scroll-smooth">
      <Header />
      <main>
        <InstitutionsHero />
        {institutions.map((inst, i) => (
          <InstitutionSection key={inst.id} institution={inst} index={i} />
        ))}
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
};

export default Institutions;
