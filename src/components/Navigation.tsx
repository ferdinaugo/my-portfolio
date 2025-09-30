import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "./ui/sheet";
import { VisuallyHidden } from "./ui/visually-hidden";
import { Menu, X, Database, MessageSquare } from "lucide-react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Services", href: "#services" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] rounded-lg flex items-center justify-center">
              <span className="text-white">IUN</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-sm text-[#1E3A8A] group-hover:text-[#0D9488] transition-colors">
                Ifeanyi Ugo Nweke
              </div>
              <div className="text-xs text-muted-foreground">
                Healthcare Tech Developer
              </div>
            </div>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className={`text-sm transition-colors hover:text-[#0D9488] ${
                  isScrolled ? "text-foreground" : "text-foreground"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-[#0D9488] text-[#0D9488] hover:bg-[#0D9488]/10"
              onClick={() => window.open('https://wa.me/447777376871', '_blank')}
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              Let's Talk
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
          
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <VisuallyHidden>
                <SheetTitle>Navigation Menu</SheetTitle>
                <SheetDescription>
                  Navigate to different sections of the portfolio
                </SheetDescription>
              </VisuallyHidden>
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] rounded-lg flex items-center justify-center">
                      <span className="text-white">IUN</span>
                    </div>
                    <div>
                      <div className="text-sm text-[#1E3A8A]">
                        Ifeanyi Ugo Nweke
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Healthcare Tech Developer
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile Navigation Links */}
                <nav className="flex-1 space-y-2">
                  {navLinks.map((link, index) => (
                    <motion.button
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => scrollToSection(link.href)}
                      className="w-full text-left px-4 py-3 rounded-lg hover:bg-[#0D9488]/10 hover:text-[#0D9488] transition-colors"
                    >
                      {link.label}
                    </motion.button>
                  ))}
                </nav>

                {/* Mobile CTA */}
                <div className="space-y-3 pt-6 border-t border-border">
                  <Button
                    className="w-full bg-gradient-to-r from-[#1E3A8A] to-[#0D9488]"
                    onClick={() => {
                      window.open('https://wa.me/447777376871', '_blank');
                      setMobileMenuOpen(false);
                    }}
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Book Consultation
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      scrollToSection('#contact');
                    }}
                  >
                    Contact Me
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}