import { motion } from "motion/react";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, Code, BarChart3, Globe } from "lucide-react";

export function About() {
  const journey = [
    {
      act: "Act 1: The Frontline",
      icon: Heart,
      title: "Nursing in Crisis Zones",
      description: "My journey began in the most challenging environments—working with MSF (Doctors Without Borders) in conflict zones, providing emergency care on offshore oil rigs for 55+ multinational personnel, and serving vulnerable populations across Nigeria.",
      highlight: "Borno, Adamawa, IRC, FHI 360, humanitarian missions",
      color: "text-red-500",
      bgColor: "bg-red-50"
    },
    {
      act: "Act 2: The Awakening",
      icon: Globe,
      title: "Seeing Technology's Potential",
      description: "On the frontlines, I witnessed firsthand how inefficient systems, poor data management, and lack of digital tools cost lives. I saw nurses overwhelmed with paperwork, families struggling to find care, and communities underserved by technology.",
      highlight: "The gap between healthcare needs and tech solutions became crystal clear",
      color: "text-amber-500",
      bgColor: "bg-amber-50"
    },
    {
      act: "Act 3: The Transformation",
      icon: Code,
      title: "Self-Taught Journey to Excellence",
      description: "While working full-time as a nurse, I embarked on a self-taught journey into software development. Late nights learning JavaScript, weekends mastering MongoDB, and countless hours building projects—all while maintaining my clinical responsibilities.",
      highlight: "MongoDB Node.js Certified Developer | USAID Data Management",
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      act: "Act 4: Building Solutions",
      icon: BarChart3,
      title: "Where Clinical Insight Meets Code",
      description: "Today, I build healthcare technology solutions that actually work—because I've lived in both worlds. Every line of code I write is informed by real clinical experience, patient safety requirements, and an understanding of what healthcare professionals truly need.",
      highlight: "OnCallr, KamsolO, QualitStat—solving real problems",
      color: "text-teal-500",
      bgColor: "bg-teal-50"
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl text-[#1E3A8A] mb-4">
            The Journey: From Emergency Rooms to Dev Rooms
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My unique path from frontline nursing to full-stack development gives me a perspective 
            that few in healthcare technology possess.
          </p>
        </motion.div>

        {/* Journey Timeline */}
        <div className="max-w-5xl mx-auto space-y-12">
          {journey.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-2 hover:shadow-xl transition-shadow">
                <div className="grid md:grid-cols-12 gap-0">
                  {/* Icon Section */}
                  <div className={`md:col-span-2 ${item.bgColor} flex items-center justify-center p-6`}>
                    <div className="relative">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className={`absolute inset-0 rounded-full ${item.color} opacity-20`}
                      />
                      <item.icon className={`w-12 h-12 ${item.color} relative z-10`} />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="md:col-span-10 p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-sm ${item.color} uppercase tracking-wide`}>
                        {item.act}
                      </span>
                    </div>
                    <h3 className="text-2xl mb-3 text-[#1E3A8A]">{item.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {item.description}
                    </p>
                    <div className={`inline-block px-4 py-2 ${item.bgColor} rounded-lg`}>
                      <p className={`text-sm ${item.color}`}>
                        ✓ {item.highlight}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 grid md:grid-cols-3 gap-6"
        >
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden group">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758691462668-046fd85ceac9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwZGlnaXRhbCUyMGlubm92YXRpb258ZW58MXx8fHwxNzU5MTg2OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Healthcare Innovation"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white">Healthcare Innovation</p>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-xl overflow-hidden group">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1692647386632-3489e174f7bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZzaG9yZSUyMG1lZGljYWwlMjBmYWNpbGl0eXxlbnwxfHx8fDE3NTkxODY5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Offshore Medical"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white">Offshore Medical Work</p>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-xl overflow-hidden group">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1OTE3NTI4OXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Data Analytics"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white">Data-Driven Solutions</p>
            </div>
          </div>
        </motion.div>

        {/* Key Differentiators */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] rounded-2xl p-8 md:p-12 text-white"
        >
          <h3 className="text-2xl md:text-3xl mb-8 text-center">What Makes Me Different</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00ED64] mt-2" />
                <div>
                  <h4 className="mb-1">Clinical Credibility</h4>
                  <p className="text-white/80 text-sm">Not just guessing at healthcare needs—I've lived them</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00ED64] mt-2" />
                <div>
                  <h4 className="mb-1">High-Pressure Experience</h4>
                  <p className="text-white/80 text-sm">Offshore rigs, conflict zones, MSF missions</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00ED64] mt-2" />
                <div>
                  <h4 className="mb-1">Cultural Competence</h4>
                  <p className="text-white/80 text-sm">55+ multi-nationality personnel, diverse teams</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00ED64] mt-2" />
                <div>
                  <h4 className="mb-1">Humanitarian Heart</h4>
                  <p className="text-white/80 text-sm">Every project centers vulnerable populations</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00ED64] mt-2" />
                <div>
                  <h4 className="mb-1">Self-Taught Excellence</h4>
                  <p className="text-white/80 text-sm">MongoDB certified while working full-time nursing</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00ED64] mt-2" />
                <div>
                  <h4 className="mb-1">Real Stakes</h4>
                  <p className="text-white/80 text-sm">Code that impacts health outcomes, not just metrics</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}