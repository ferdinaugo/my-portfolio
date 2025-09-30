import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Star, Quote, Linkedin } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Dr. Lotsi Damilola",
      title: "Ph.D, ACIPM, HRPL, ACA",
      company: "Healthcare Professional",
      quote: "Highly Professional with a good work relationship.",
      rating: 5,
      initials: "DL",
      source: "LinkedIn"
    },
    {
      name: "Murphy Opadotun",
      title: "Healthcare Administrator",
      company: "Medical Facility Management",
      quote: "I have worked with Ifeanyi since 2019, although I didn't supervise him directly, feedback from his supervisors and interactions with him shows him as a model professional. He is open to changes and responds well to innovation.",
      rating: 5,
      initials: "MO",
      source: "LinkedIn"
    },
    {
      name: "MongoDB Services Client",
      title: "E-commerce Store Owner",
      company: "Shopify Business",
      quote: "Super fast migration and clean dashboard setup! Our Shopify product database is now lightning fast.",
      rating: 5,
      initials: "MC",
      source: "Client Review"
    }
  ];

  const stats = [
    { value: "677+", label: "LinkedIn Followers" },
    { value: "500+", label: "Professional Connections" },
    { value: "3", label: "LinkedIn Recommendations" },
    { value: "100%", label: "Client Satisfaction" }
  ];

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl text-[#1E3A8A] mb-4">
            What People Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Testimonials from healthcare professionals, clients, and collaborators
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full border-2 hover:shadow-xl transition-shadow relative">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote className="w-16 h-16 text-[#1E3A8A]" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F97316] text-[#F97316]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-muted-foreground mb-6 relative z-10 italic">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <Avatar className="bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] text-white">
                    <AvatarFallback className="bg-transparent">{testimonial.initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-muted-foreground">{testimonial.title}</p>
                    {testimonial.company && (
                      <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                    )}
                  </div>
                  {testimonial.source === "LinkedIn" && (
                    <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 text-center border-2 hover:shadow-lg transition-shadow">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
                className="text-3xl md:text-4xl text-[#0D9488] mb-2"
              >
                {stat.value}
              </motion.div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </motion.div>

        {/* Professional Certifications Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16"
        >
          <Card className="p-8 bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] text-white border-0">
            <div className="text-center mb-6">
              <h3 className="text-2xl mb-2">Certifications & Credentials</h3>
              <p className="text-white/80">Professional qualifications that validate expertise</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "MongoDB Node.js Developer",
                "USAID Data Management",
                "Registered Nurse (RN)",
                "UNFPA GBV Management",
                "IOM Camp Management",
                "MEAL Specialist",
                "Offshore Safety Certified"
              ].map((cert, i) => (
                <Badge 
                  key={i} 
                  className="px-4 py-2 bg-white/20 text-white border-white/30 hover:bg-white/30"
                >
                  ✓ {cert}
                </Badge>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}