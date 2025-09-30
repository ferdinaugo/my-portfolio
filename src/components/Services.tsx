import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Database, 
  Server, 
  TrendingUp, 
  Smartphone,
  ShoppingCart,
  BarChart3,
  Shield,
  Zap,
  Cloud,
  RefreshCw,
  FileJson,
  Activity,
  Stethoscope,
  Code,
  Users,
  FileText,
  Briefcase
} from "lucide-react";

export function Services() {
  const mongoServices = [
    {
      icon: Cloud,
      title: "MongoDB Atlas Setup & Management",
      description: "Secure cluster configuration, cloud backup implementation, performance monitoring and cost-effective scaling strategies.",
      features: ["Cluster Setup", "Security Config", "Backup Systems", "24/7 Monitoring"]
    },
    {
      icon: RefreshCw,
      title: "SQL to NoSQL Migration",
      description: "Seamless migration from MySQL/PostgreSQL to MongoDB with zero downtime guarantee and data integrity verification.",
      features: ["Zero Downtime", "Data Validation", "Performance Tuning", "Post-Migration Support"]
    },
    {
      icon: FileJson,
      title: "Data Modeling & Schema Design",
      description: "Strategic NoSQL structure planning with optimized indexing for speed and scalable architecture for future growth.",
      features: ["Schema Design", "Index Optimization", "Query Efficiency", "Scalability Planning"]
    },
    {
      icon: Server,
      title: "App Backend Support",
      description: "REST API-ready database structures, MERN stack integration, real-time queries and WebSocket support for live data.",
      features: ["REST APIs", "MERN Integration", "Real-time Data", "WebSocket Support"]
    },
    {
      icon: BarChart3,
      title: "Real-Time Dashboards",
      description: "MongoDB Charts implementation, Metabase dashboards, and custom analytics solutions for marketing, sales, and inventory.",
      features: ["MongoDB Charts", "Custom Dashboards", "Analytics", "Data Visualization"]
    },
    {
      icon: Briefcase,
      title: "Custom Business Tools",
      description: "Lightweight CRM systems, inventory management platforms, quote/order tracking, and client portal development.",
      features: ["CRM Systems", "Inventory Tools", "Order Tracking", "Client Portals"]
    }
  ];

  const healthcareServices = [
    {
      icon: Stethoscope,
      title: "Healthcare Software Development",
      description: "Custom patient management systems, clinical workflow optimization, and HIPAA-compliant solutions."
    },
    {
      icon: Database,
      title: "MongoDB-Powered Health Records",
      description: "Secure, scalable electronic health record systems with MongoDB backend and real-time access."
    },
    {
      icon: Activity,
      title: "Compliance Tracking Tools",
      description: "CQC and regulatory compliance platforms designed by someone who understands healthcare from the inside."
    },
    {
      icon: Smartphone,
      title: "Telehealth Platforms",
      description: "Video consultation platforms, appointment scheduling, and patient communication systems."
    }
  ];

  const additionalServices = [
    {
      icon: TrendingUp,
      title: "Data Analytics & M&E",
      description: "Impact measurement dashboards, grant management tools, and field data collection platforms for NGOs."
    },
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "MERN stack web applications, API development and integration, custom software solutions."
    },
    {
      icon: FileText,
      title: "Technical Documentation",
      description: "Clear, comprehensive documentation for your projects, APIs, and systems."
    },
    {
      icon: Users,
      title: "Virtual Assistance",
      description: "Technical support, project management, content creation, and lead generation services."
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl text-[#1E3A8A] mb-4">
            Services & Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive technology services from database architecture to healthcare solutions
          </p>
        </motion.div>

        {/* MongoDB Cloud Services - Featured */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <Card className="overflow-hidden border-2 border-[#00ED64]/30 bg-gradient-to-br from-[#001E2B] to-[#003D5C] text-white">
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#00ED64] flex items-center justify-center">
                  <Database className="w-6 h-6 text-[#001E2B]" />
                </div>
                <div>
                  <Badge className="bg-[#00ED64] text-[#001E2B] mb-2">Specialized Offering</Badge>
                  <h3 className="text-2xl md:text-3xl">MongoDB Cloud Services</h3>
                </div>
              </div>
              
              <p className="text-xl mb-4 text-white/90">
                Fast, Secure, and Scalable MongoDB Solutions for Growing Businesses
              </p>
              
              <p className="text-white/70 mb-8 max-w-3xl">
                I help businesses and developers set up, manage, and optimize MongoDB cloud databases using 
                MongoDB Atlas and Compass. Whether you need cloud migration, backend support for your app, 
                or real-time data dashboards, I offer affordable, scalable solutions designed for small 
                businesses and startups.
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {mongoServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="p-6 h-full bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-colors">
                      <service.icon className="w-8 h-8 text-[#00ED64] mb-4" />
                      <h4 className="text-lg mb-2 text-white">{service.title}</h4>
                      <p className="text-sm text-white/70 mb-4">{service.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {service.features.map((feature, i) => (
                          <Badge key={i} variant="secondary" className="bg-white/10 text-white/80 text-xs border-white/20">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg"
                  className="bg-[#00ED64] hover:bg-[#00ED64]/90 text-[#001E2B]"
                  onClick={() => window.open('https://wa.me/447777376871', '_blank')}
                >
                  <Zap className="mr-2 h-4 w-4" />
                  Request MongoDB Services
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Schedule Consultation
                </Button>
              </div>

              <div className="mt-8 pt-8 border-t border-white/20">
                <p className="text-sm text-white/60">
                  <strong className="text-white/90">Ideal for:</strong> Small businesses, startup founders, 
                  web & mobile developers, marketing teams, e-commerce stores, healthcare startups
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Healthcare Services */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl text-[#1E3A8A] mb-2">
              Healthcare Technology Solutions
            </h3>
            <p className="text-muted-foreground">
              Built by someone who understands clinical workflows and patient needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {healthcareServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full border-2 border-[#1E3A8A]/20 hover:border-[#1E3A8A]/50 hover:shadow-lg transition-all">
                  <div className="bg-[#1E3A8A]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-[#1E3A8A]" />
                  </div>
                  <h4 className="text-lg mb-2 text-[#1E3A8A]">{service.title}</h4>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Services */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl text-[#1E3A8A] mb-2">
              Additional Professional Services
            </h3>
            <p className="text-muted-foreground">
              Comprehensive support for tech startups and NGOs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full border-2 hover:shadow-lg transition-shadow">
                  <div className="bg-[#0D9488]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-[#0D9488]" />
                  </div>
                  <h4 className="text-lg mb-2">{service.title}</h4>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16"
        >
          <Card className="p-8 bg-gradient-to-br from-[#0D9488]/5 to-[#1E3A8A]/5 border-2">
            <h4 className="text-xl text-[#1E3A8A] mb-4 text-center">Technology Stack</h4>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "MongoDB Atlas",
                "MongoDB Compass",
                "Node.js",
                "Express.js",
                "React.js",
                "Firebase",
                "Paystack",
                "Metabase",
                "MERN Stack",
                "REST APIs",
                "WebSockets",
                "IndexedDB"
              ].map((tech, i) => (
                <Badge key={i} variant="secondary" className="px-4 py-2">
                  {tech}
                </Badge>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}