import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Database, 
  Code2, 
  BarChart3, 
  Heart, 
  Wrench,
  Server,
  Globe,
  Activity,
  Shield,
  FileText,
  TrendingUp,
  Users
} from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      title: "Backend Development",
      icon: Server,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      skills: [
        { name: "Node.js", level: 95, cert: "MongoDB Certified" },
        { name: "MongoDB", level: 95, cert: "MongoDB Certified" },
        { name: "Express.js", level: 90 },
        { name: "RESTful API Design", level: 90 },
        { name: "Database Architecture", level: 85 }
      ]
    },
    {
      title: "Frontend Development",
      icon: Code2,
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200",
      skills: [
        { name: "React.js", level: 90, cert: "OnCallr Platform" },
        { name: "JavaScript (ES6+)", level: 90 },
        { name: "HTML5 & CSS3", level: 90 },
        { name: "Tailwind CSS", level: 85 },
        { name: "Responsive Design", level: 90 }
      ]
    },
    {
      title: "Data Analytics & Visualization",
      icon: BarChart3,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      skills: [
        { name: "Statistical Analysis", level: 85, cert: "USAID Certified" },
        { name: "Data Management", level: 90 },
        { name: "Monitoring & Evaluation", level: 90 },
        { name: "Data Visualization", level: 80 },
        { name: "Decision Analytics", level: 85 }
      ]
    },
    {
      title: "Healthcare Expertise",
      icon: Heart,
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      skills: [
        { name: "Clinical Workflow Optimization", level: 95 },
        { name: "HIPAA/Data Privacy", level: 90 },
        { name: "Patient-Centered Design", level: 95 },
        { name: "Medical Terminology", level: 95 },
        { name: "Emergency Response", level: 95, cert: "8+ Years" }
      ]
    },
    {
      title: "Tools & Platforms",
      icon: Wrench,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
      skills: [
        { name: "Git/GitHub", level: 85 },
        { name: "Firebase", level: 80 },
        { name: "Paystack Integration", level: 85 },
        { name: "MongoDB Atlas", level: 90 },
        { name: "Hostinger Deployment", level: 80 }
      ]
    },
    {
      title: "Specialized Knowledge",
      icon: Shield,
      color: "text-teal-600",
      bgColor: "bg-teal-50",
      borderColor: "border-teal-200",
      skills: [
        { name: "Healthcare Compliance (CQC)", level: 90 },
        { name: "Humanitarian Operations", level: 95, cert: "MSF" },
        { name: "Offshore Medical Protocols", level: 95 },
        { name: "Multi-cultural Team Management", level: 90 },
        { name: "Project Management", level: 85 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl text-[#1E3A8A] mb-4">
            Technical Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A unique blend of healthcare domain knowledge and modern full-stack development capabilities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <Card className={`p-6 h-full border-2 ${category.borderColor} hover:shadow-xl transition-shadow`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`${category.bgColor} p-3 rounded-lg`}>
                    <category.icon className={`w-6 h-6 ${category.color}`} />
                  </div>
                  <h3 className="text-lg text-[#1E3A8A]">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-foreground">{skill.name}</span>
                        {skill.cert && (
                          <Badge variant="secondary" className="text-xs">
                            {skill.cert}
                          </Badge>
                        )}
                      </div>
                      <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                          className={`absolute inset-y-0 left-0 rounded-full ${category.bgColor} border ${category.borderColor}`}
                          style={{ 
                            background: `linear-gradient(90deg, ${category.color.replace('text-', 'hsl(var(--')} 0%, ${category.color.replace('text-', 'hsl(var(--')} 100%))`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Key Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 grid md:grid-cols-4 gap-6"
        >
          <Card className="p-6 text-center border-2 border-[#00ED64]/20 bg-gradient-to-br from-[#00ED64]/5 to-transparent">
            <Database className="w-10 h-10 text-[#00ED64] mx-auto mb-3" />
            <h4 className="mb-2 text-[#1E3A8A]">MongoDB Certified</h4>
            <p className="text-sm text-muted-foreground">Node.js Developer Path</p>
          </Card>

          <Card className="p-6 text-center border-2 border-[#1E3A8A]/20 bg-gradient-to-br from-[#1E3A8A]/5 to-transparent">
            <Activity className="w-10 h-10 text-[#1E3A8A] mx-auto mb-3" />
            <h4 className="mb-2 text-[#1E3A8A]">8+ Years</h4>
            <p className="text-sm text-muted-foreground">Healthcare Experience</p>
          </Card>

          <Card className="p-6 text-center border-2 border-[#0D9488]/20 bg-gradient-to-br from-[#0D9488]/5 to-transparent">
            <TrendingUp className="w-10 h-10 text-[#0D9488] mx-auto mb-3" />
            <h4 className="mb-2 text-[#1E3A8A]">USAID Certified</h4>
            <p className="text-sm text-muted-foreground">Data Management</p>
          </Card>

          <Card className="p-6 text-center border-2 border-[#F97316]/20 bg-gradient-to-br from-[#F97316]/5 to-transparent">
            <Users className="w-10 h-10 text-[#F97316] mx-auto mb-3" />
            <h4 className="mb-2 text-[#1E3A8A]">MSF Veteran</h4>
            <p className="text-sm text-muted-foreground">Humanitarian Work</p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}