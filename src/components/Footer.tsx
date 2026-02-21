import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Youtube, Heart } from "lucide-react";

const footerLinks = {
  quickLinks: [
    { name: "About Us", href: "#about" },
    { name: "Our Schools", href: "#schools" },
    { name: "Admissions", href: "#admissions" },
    { name: "Academic Calendar", href: "#" },
    { name: "News & Events", href: "#" }
  ],
  institutions: [
    { name: "Calvary Bible College", href: "#" },
    { name: "Calvary Arrows Nursery & Primary", href: "#" },
    { name: "Higher Teacher Training College", href: "#" }
  ],
  support: [
    { name: "Contact Us", href: "#contact" },
    { name: "FAQs", href: "#" },
    { name: "Donate", href: "#" },
    { name: "Careers", href: "#" }
  ]
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" }
];

export const Footer = () => {
  return (
    <footer className="bg-navy text-primary-foreground">
      {/* Main Footer */}
      <div className="section-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-gold-dark flex items-center justify-center shadow-lg">
                <span className="text-accent-foreground font-serif font-bold text-2xl">C</span>
              </div>
              <div>
                <span className="font-serif font-bold text-xl block">Calvary</span>
                <span className="text-sm opacity-80">Educational Establishment</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 leading-relaxed mb-6">
              Shaping character, building competence, and inspiring courage 
              through Christ-centered education since 2008.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Institutions */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-5">Our Institutions</h4>
            <ul className="space-y-3">
              {footerLinks.institutions.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-5">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-primary-foreground/60 text-center md:text-left">
              © {new Date().getFullYear()} Calvary Educational Establishment. All rights reserved.
            </p>
            <p className="text-sm text-primary-foreground/60 flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-accent fill-accent" /> in Bamenda, Cameroon
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
