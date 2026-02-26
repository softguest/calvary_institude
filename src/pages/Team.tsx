import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import WaveDivider from "@/components/WaveDivider";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import farmtwo from "@/assets/images/dean.jpeg";
import aboutHero from "@/assets/images/propaitor.jpeg";
import propeitor from "@/assets/images/propaitor.jpeg";
import madam from "@/assets/images/madam.png";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TeamGrid from "@/components/TeamGrid";

const contactInfo = [
  {
    icon: MapPin,
    name: "Pst(Dr) Nkweti Daniel F.",
    title: "Rector",
    content: "is a dedicated educator and leader with a profound commitment to advancing educational excellence within the Calvary Educational Establishment.",
    subtext: "Pst(Dr) Nkweti Daniel F. is a dedicated educator and leader with a profound commitment to advancing educational excellence within the Calvary Educational Establishment. He has an extensive academic background, having studied at esteemed institutions, including City College of Commerce in Mankon, BUST in Nkwen, COMAT in Nigeria, CFNBI in Texas, Truine Biblical University Washington DC USA, and Corban University amongst others. With a wealth of experience in educational leadership and a passion for nurturing the next generation of learners, Dr. Nkweti has been instrumental in developing innovative programs that emphasize inclusive education and holistic development. His vision is to create a nurturing environment where students can thrive academically and spiritually, preparing them for meaningful contributions to society. Under his guidance the Calvary Educational Establishment that started in 2008 as a  Bible College gave birth to Calvary Arrows Nursery and Primary School in 2012 and Calvary Higher Teacher Training College in 2021 respectively. The Calvary Educational Establishment has flourished, embodying the values of integrity, excellence, and community service. Dr. Nkweti continues to inspire educators and students alike with his dedication to lifelong learning and personal growth.",
    image: propeitor
  },
  {
    icon: Phone,
    name: "Tankie Boris Mingo",
    title: "Academic Dean",
    content: "Tankie Boris Mingo is a Cameroonian educator, theologian, and pastor with interdisciplinary training spanning technical education, philosophy, theology, human rights, and special needs studies.",
    subtext: "Tankie Boris Mingo is a Cameroonian educator, theologian, and pastor with interdisciplinary training spanning technical education, philosophy, theology, human rights, and special needs studies. He is currently a government teacher at Government Technical High School (GTHS), Mbengwi, and serves as Dean of Studies at Calvary Arrow University. His early education was completed in Foumbot, where he obtained the First School Leaving Certificate (FSLC) and the General Certificate of Education Ordinary Level with eleven subjects. He later pursued secondary education at Government Bilingual High School (GBHS), Atiela, where he obtained the GCE Advanced Level in the science stream with five subjects. Mr. Mingo holds a Higher National Diploma (HND) in Mechanical Fabrication from the National Polytechnic, Bamenda, reflecting a strong foundation in technical and vocational education. Responding to a vocational calling, he spent eight years in Catholic seminary formation in preparation for priesthood, during which he earned a Bachelor of Education (B.Ed.) in Philosophy from the Bamenda University of Science and Technology. He further obtained a Bachelor’s Degree in Theology from Calvary Arrow Bible College and was ordained as a pastor in 2016. He is presently the Overseer of the Gathering of the Vine Ministry, Bamenda, where he provides spiritual leadership, teaching, and pastoral oversight. In addition to his theological and educational training, Mr. Mingo earned a Certificate in Human Rights following a two-year professional training programme on supporting women’s participation in conflict resolution under the Centre for Human Rights and Democracy in Africa (CHRDA), demonstrating his commitment to social justice and peacebuilding.He is currently pursuing Master’s degree studies in Theology, Special Needs Education, and Philosophy, further consolidating his academic profile and reinforcing his engagement with inclusive education, ethical leadership, and advanced theological scholarship.",
    image: farmtwo
  },
  {
    icon: Phone,
    name: "Madam Afor Claudia Fru",
    title: "Registrar",
    content: "Madam Afor Claudia Fru serves as the Registrar of Calvary Educational Establishment, where she plays a pivotal role in the administration and academic oversight of the institution.",
    subtext: "Madam Afor Claudia Fru serves as the Registrar of Calvary Educational Establishment, where she plays a pivotal role in the administration and academic oversight of the institution. She completed her primary education at PS Ntaturu in 2001, followed by her secondary education at City College of Commerce Mankon in 2005. In 2008, she earned her Advanced Leve GCE from Longla Comprehensive High School Mankon. Madam Fru furthered her education at the Full Gospel Bilingual Teacher Training College in Mbengwi, where she laid the foundation for her teaching career and was awarded the Grade One Certificate. She holds a Higher National Diploma (HND) in Didactics, Curriculum Development and Teaching obtained in 2022, a Bachelor of Science in Education (BSc Ed) awarded in 2023, and a Master in Curriculum Design in 2025. She is currently pursuing a second Master in Special Needs Education.In addition to her administrative duties, Madam Fru heads Calvary Arrows Bilingual Nursery and Primary School (BNPS) and teaches across all levels within the Calvary Educational Establishment. She is married to Pst(Dr) Nkweti Daniel Fru, and together they are blessed with five children. Her commitment to educational excellence and holistic development reflects her passion for nurturing the next generation.",
    image: madam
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
         <TeamGrid contactInfo={contactInfo} isInView={isInView} />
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