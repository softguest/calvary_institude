import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import InstitutionsSection from "@/components/InstitutionsSection";
import MottoSection from "@/components/MottoSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="scroll-smooth">
      <Header />
      <main>
        <HeroSection />
        <section id="about">
          <AboutSection />
        </section>
        <section id="schools">
          <InstitutionsSection />
        </section>
        <MottoSection />
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
