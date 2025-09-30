import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  MessageSquare,
  Heart,
  Database,
  Code,
  Activity
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Services", href: "#services" }
  ];

  const services = [
    "MongoDB Cloud Services",
    "Healthcare Software",
    "Full-Stack Development",
    "Data Analytics"
  ];

  return (
    <footer className="bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <span className="text-white">IUN</span>
              </div>
              <div>
                <h3 className="text-lg">Ifeanyi Ugo Nweke</h3>
                <p className="text-xs text-white/80">Healthcare Tech Developer</p>
              </div>
            </div>
            <p className="text-sm text-white/80 mb-4">
              From Bedside to Backend - Building healthcare solutions with clinical insight and technical excellence.
            </p>
            <div className="flex gap-3">
              <Badge className="bg-white/20 text-white border-white/30">
                <Database className="w-3 h-3 mr-1" />
                MongoDB Certified
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30">
                <Activity className="w-3 h-3 mr-1" />
                8+ Years
              </Badge>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-sm text-white/80">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4">Get In Touch</h4>
            <div className="space-y-3">
              <a 
                href="mailto:nwekeugoch@gmail.com"
                className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                nwekeugoch@gmail.com
              </a>
              <a 
                href="https://wa.me/447777376871"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                +44 7777 376871
              </a>
              <div className="flex items-center gap-2 text-sm text-white/80">
                <MapPin className="w-4 h-4" />
                London, England, UK
              </div>
              <a 
                href="https://linkedin.com/in/inweke"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                linkedin.com/in/inweke
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-white/70 text-center md:text-left">
            <p>© {currentYear} Ifeanyi Ugo Nweke. All rights reserved.</p>
            <p className="text-xs mt-1">
              Built with clinical insight and technical excellence
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-white/70">
            <span>Made with</span>
            <Heart className="w-4 h-4 fill-red-400 text-red-400" />
            <span>for better healthcare technology</span>
          </div>
        </div>

        {/* Tech Stack Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 pt-8 border-t border-white/20 text-center"
        >
          <p className="text-xs text-white/60 mb-3">Built with modern web technologies</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Motion"].map((tech) => (
              <Badge 
                key={tech} 
                variant="secondary" 
                className="bg-white/10 text-white/80 border-white/20 text-xs"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed bottom-8 right-8 z-40"
      >
        <Button
          size="icon"
          className="rounded-full bg-[#0D9488] hover:bg-[#0D9488]/90 shadow-lg"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <Activity className="w-5 h-5 rotate-90" />
        </Button>
      </motion.div>
    </footer>
  );
}