import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { 
  Download, 
  Calendar, 
  Github, 
  Linkedin, 
  Mail,
  MessageSquare,
  Database,
  Activity,
  Users,
  Award
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import profileImage from "figma:asset/b966d352988e76e70aebd400bd6875ff1c3e5232.png";

export function Hero() {
  const stats = [
    { icon: Users, value: "55+", label: "Multinational Personnel Supported" },
    { icon: Activity, value: "8+", label: "Years Healthcare Experience" },
    { icon: Database, value: "MERN", label: "Stack Expert" },
    { icon: Award, value: "MongoDB", label: "Certified Developer" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1E3A8A]/5 via-white to-[#0D9488]/5">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] bg-[#0D9488]/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute -bottom-1/2 -left-1/4 w-[600px] h-[600px] bg-[#1E3A8A]/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="px-3 py-1 bg-[#00ED64]/10 text-[#00875D] border-[#00ED64]/20">
                <Database className="w-3 h-3 mr-1" />
                MongoDB Certified
              </Badge>
              <Badge variant="secondary" className="px-3 py-1">
                677 LinkedIn Followers
              </Badge>
              <Badge variant="secondary" className="px-3 py-1">
                MSF Veteran
              </Badge>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <p className="text-[#0D9488] tracking-wide uppercase mb-2">From Bedside to Backend</p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight text-[#1E3A8A]">
                  Healthcare Solutions Built by Someone Who's{" "}
                  <span className="text-[#0D9488]">Worn the Scrubs</span>
                </h1>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-lg text-muted-foreground max-w-xl"
              >
                <strong>Nurse | MongoDB & Node.js Developer | Data Analyst</strong>
                <br />
                Transforming healthcare delivery through compassionate design and data-driven solutions.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Button 
                size="lg" 
                className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Projects
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-[#0D9488] text-[#0D9488] hover:bg-[#0D9488]/10"
                onClick={() => window.open('https://wa.me/447777376871', '_blank')}
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Book Free Consultation
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex gap-4 pt-4"
            >
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => window.open('https://linkedin.com/in/inweke', '_blank')}
                className="hover:bg-[#0D9488]/10 hover:text-[#0D9488]"
              >
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => window.location.href = 'mailto:nwekeugoch@gmail.com'}
                className="hover:bg-[#0D9488]/10 hover:text-[#0D9488]"
              >
                <Mail className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => window.open('https://wa.me/447777376871', '_blank')}
                className="hover:bg-[#0D9488]/10 hover:text-[#0D9488]"
              >
                <MessageSquare className="h-5 w-5" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Decorative rings */}
              <motion.div 
                className="absolute inset-0 rounded-full border-4 border-[#0D9488]/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute inset-8 rounded-full border-4 border-[#1E3A8A]/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Profile Image */}
              <div className="absolute inset-16 rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <ImageWithFallback
                  src={profileImage}
                  alt="Ifeanyi Ugo Nweke - Healthcare Technology Developer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badges */}
              <motion.div
                className="absolute top-0 right-0 bg-white rounded-full p-4 shadow-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Database className="w-8 h-8 text-[#00ED64]" />
              </motion.div>
              
              <motion.div
                className="absolute bottom-0 left-0 bg-white rounded-full p-4 shadow-xl"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <Activity className="w-8 h-8 text-[#1E3A8A]" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-border hover:shadow-xl transition-shadow"
            >
              <stat.icon className="w-8 h-8 text-[#0D9488] mb-3" />
              <div className="space-y-1">
                <div className="text-2xl text-[#1E3A8A]">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}