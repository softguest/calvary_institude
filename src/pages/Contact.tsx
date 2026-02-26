import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WaveDivider from "@/components/WaveDivider";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

/* ─── Schema ─── */
const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  subject: z.string().trim().min(1, "Subject is required").max(200),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

/* ─── Data ─── */
const contactCards = [
  {
    icon: MapPin,
    title: "Visit Us",
    content: "Bamenda, Cameroon",
    subtext: "North West Region",
  },
    {
    icon: CheckCircle,
    title: "Mode of study",
    content: "ONSITE/ONLINE",
    subtext: "(morning and Afternoon shifts)",
  },
  // {
  //   icon: Phone,
  //   title: "Call Us",
  //   content: "+237 677 233 516",
  //   subtext: "Mon – Fri, 8am – 2pm",
  // },
  // {
  //   icon: Mail,
  //   title: "Email Us",
  //   content: "calvarybiblecollege_cameroon@yahoo.com",
  //   subtext: "We respond within 24 hours",
  // },
  {
    icon: Clock,
    title: "Office Hours",
    content: "8:00 AM – 2:00 PM",
    subtext: "Monday through Friday",
  },
];

/* ─── Hero ─── */
const ContactHero = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={ref} className="relative h-[50vh] min-h-[380px] overflow-hidden flex items-center justify-center">
      <motion.div className="absolute inset-0" style={{ y }}>
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-navy" />
        {/* decorative circles */}
        <div className="absolute top-20 left-[10%] w-72 h-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-10 right-[15%] w-96 h-96 rounded-full bg-navy-light/20 blur-3xl" />
      </motion.div>

      <div className="relative z-10 text-center section-container">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-accent font-semibold tracking-widest uppercase text-sm"
        >
          Get In Touch
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground mt-4"
        >
          Contact & <span className="text-gradient-gold">Location</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mt-4"
        >
          We'd love to hear from you. Reach out with questions about admissions, programs, or campus visits.
        </motion.p>
      </div>

      <WaveDivider position="bottom" fillColor="hsl(var(--background))" />
    </section>
  );
};

/* ─── Contact Info Cards ─── */
const ContactCards = () => {
  const ref = useRef(null);

  return (
    <section ref={ref} className="relative py-16 bg-background">
      <div className="section-container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="text-center p-7 rounded-2xl glass-card-solid hover:shadow-[var(--shadow-elevated)] transition-shadow duration-300 border border-border/50"
            >
              <div className="w-14 h-14 mx-auto bg-gradient-to-br from-navy to-navy-light rounded-xl flex items-center justify-center mb-4 shadow-lg">
                <card.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-serif font-semibold text-lg text-foreground mb-1">{card.title}</h3>
              <p className="text-foreground font-medium text-sm mb-0.5 break-all">{card.content}</p>
              <p className="text-xs text-muted-foreground">{card.subtext}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── Form + Map ─── */
const ContactFormAndMap = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const key = issue.path[0] as string;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setSubmitted(true);
    toast({ title: "Message Sent", description: "We'll get back to you within 24 hours." });
  };

  return (
    <section className="relative py-20 bg-gradient-to-b from-background to-secondary/40">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold tracking-widest uppercase text-sm">Reach Out</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3">
            Send Us a <span className="text-gradient-gold">Message</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-10 rounded-2xl glass-card-solid border border-border/50"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-serif font-bold text-xl text-foreground">Thank You!</h3>
                <p className="text-muted-foreground max-w-sm">
                  Your message has been received. We'll respond within 24 hours.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-2"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      className={errors.name ? "border-destructive" : ""}
                    />
                    {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={errors.email ? "border-destructive" : ""}
                    />
                    {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="What is this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    className={errors.subject ? "border-destructive" : ""}
                  />
                  {errors.subject && <p className="text-xs text-destructive">{errors.subject}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Write your message…"
                    value={formData.message}
                    onChange={handleChange}
                    className={errors.message ? "border-destructive" : ""}
                  />
                  {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-accent hover:bg-gold-dark text-accent-foreground font-semibold rounded-xl shadow-[var(--shadow-gold)] hover:shadow-lg transition-all duration-300"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            )}
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)] border border-border/50 h-full min-h-[420px]"
          >
            <iframe
              title="Calvary Educational Establishment Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63474.94564005!2d10.1218!3d5.9597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x105f12a5d2b3e8e5%3A0xf7f3e5c5c4a1a1a1!2sBamenda%2C%20Cameroon!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              className="w-full h-full min-h-[420px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ─── Page ─── */
const Contact = () => (
  <div className="scroll-smooth">
    <Header />
    <main>
      <ContactHero />
      <ContactCards />
      <ContactFormAndMap />
    </main>
    <Footer />
  </div>
);

export default Contact;
