import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  MessageSquare,
  Calendar,
  Download,
  ExternalLink,
  Send
} from "lucide-react";

export function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "nwekeugoch@gmail.com",
      action: "mailto:nwekeugoch@gmail.com",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: MessageSquare,
      label: "WhatsApp",
      value: "+44 7777 376871",
      action: "https://wa.me/447777376871",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+44 7777 376871",
      action: "tel:+447777376871",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/inweke",
      action: "https://linkedin.com/in/inweke",
      color: "text-[#0A66C2]",
      bgColor: "bg-[#0A66C2]/10"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl text-[#1E3A8A] mb-4">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you need MongoDB services, healthcare software, or want to discuss a project, 
            I'm here to help transform your ideas into reality.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl text-[#1E3A8A] mb-6">Get In Touch</h3>
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-5 h-5 text-[#0D9488] mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Based in</p>
                  <p>London, England, United Kingdom</p>
                </div>
              </div>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card 
                    className="p-4 border-2 hover:shadow-lg transition-all cursor-pointer group"
                    onClick={() => {
                      if (method.action.startsWith('http')) {
                        window.open(method.action, '_blank');
                      } else {
                        window.location.href = method.action;
                      }
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`${method.bgColor} p-3 rounded-lg`}>
                        <method.icon className={`w-5 h-5 ${method.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground mb-1">{method.label}</p>
                        <p className="group-hover:text-[#0D9488] transition-colors">
                          {method.value}
                        </p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <Button 
                className="w-full bg-gradient-to-r from-[#1E3A8A] to-[#0D9488] hover:opacity-90"
                size="lg"
                onClick={() => window.open('https://wa.me/447777376871', '_blank')}
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Book Free 30-Min Consultation
              </Button>
              
              <Button 
                variant="outline"
                className="w-full"
                size="lg"
                onClick={() => window.open('https://ferdinandugo.systeme.io/freehealthassesment', '_blank')}
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Free Health Assessment Tool
              </Button>

              <Button 
                variant="outline"
                className="w-full"
                size="lg"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </Button>
            </div>

            {/* Availability Badge */}
            <Card className="p-4 bg-green-50 border-2 border-green-200">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping" />
                </div>
                <div>
                  <p className="text-sm">
                    <strong className="text-green-800">Available for new projects</strong>
                  </p>
                  <p className="text-xs text-green-700">Typically responds within 24 hours</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="p-8 border-2">
              <h3 className="text-2xl text-[#1E3A8A] mb-6">Send a Message</h3>
              <form className="space-y-6" onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const subject = encodeURIComponent(formData.get('subject') as string || 'Contact from Portfolio');
                const body = encodeURIComponent(
                  `Name: ${formData.get('name')}\nEmail: ${formData.get('email')}\n\n${formData.get('message')}`
                );
                window.location.href = `mailto:nwekeugoch@gmail.com?subject=${subject}&body=${body}`;
              }}>
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm">Your Name</label>
                  <Input 
                    id="name"
                    name="name"
                    placeholder="John Doe" 
                    required
                    className="border-2"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm">Email Address</label>
                  <Input 
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com" 
                    required
                    className="border-2"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm">Subject</label>
                  <Input 
                    id="subject"
                    name="subject"
                    placeholder="MongoDB Services Inquiry" 
                    required
                    className="border-2"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm">Message</label>
                  <Textarea 
                    id="message"
                    name="message"
                    placeholder="Tell me about your project..." 
                    rows={6}
                    required
                    className="border-2 resize-none"
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-[#0D9488] hover:bg-[#0D9488]/90"
                  size="lg"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground text-center">
                  Prefer a quick chat?{" "}
                  <button
                    onClick={() => window.open('https://wa.me/447777376871', '_blank')}
                    className="text-[#0D9488] hover:underline"
                  >
                    Message me on WhatsApp
                  </button>
                </p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Services Overview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <Card className="p-8 bg-gradient-to-br from-[#1E3A8A]/5 to-[#0D9488]/5 border-2">
            <h4 className="text-xl text-[#1E3A8A] mb-4">How I Can Help</h4>
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {[
                "MongoDB Cloud Services",
                "Healthcare Software",
                "Full-Stack Development",
                "Data Analytics",
                "API Development",
                "Database Migration",
                "Technical Consulting",
                "M&E Systems"
              ].map((service, i) => (
                <Badge key={i} variant="secondary" className="px-4 py-2">
                  {service}
                </Badge>
              ))}
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              From database architecture to patient-centered healthcare applications, 
              I bring clinical insight and technical excellence to every project.
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}