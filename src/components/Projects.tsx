"use client";
import * as React from "react";
import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  ExternalLink, 
  Shield, 
  CreditCard, 
  MapPin, 
  Star,
  Database,
  Zap,
  Lock,
  FileText,
  CheckCircle2,
  TrendingUp,
  Users,
  Activity
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Projects() {
  const projects = [
    {
      id: "oncallr",
      name: "OnCallr",
      tagline: "Connecting Nigerian Families with Verified, Professional Nursing Care",
      description: "A comprehensive healthcare marketplace platform that solves the critical problem of finding reliable, verified nurses for home care in Nigeria.",
      problem: [
        "Families struggle to find reliable, verified nurses for home care",
        "Informal hiring lacks transparency, safety, payment protection",
        "Nurses lack professional platforms to showcase qualifications",
        "No secure payment systems = trust issues on both sides"
      ],
      solution: "Built full-stack web application connecting patients/families with licensed nurses, implementing comprehensive nurse verification, Paystack escrow payments, sophisticated filtering, and a review/rating system.",
      tech: ["React.js", "Node.js", "MongoDB", "Firebase", "Paystack API"],
      features: [
        { icon: Shield, text: "License verification system" },
        { icon: Star, text: "Transparent pricing and reviews" },
        { icon: CreditCard, text: "Secure escrow payments" },
        { icon: MapPin, text: "Location-based filtering" },
        { icon: Activity, text: "Specialty matching" },
        { icon: CheckCircle2, text: "Calendar availability" }
      ],
      impact: [
        "Solves critical healthcare access problem in Nigeria",
        "Provides income opportunities for nurses",
        "Ensures patient safety through verification",
        "Creates transparent, trust-based marketplace"
      ],
      liveUrl: "https://oncallr.com",
      image: "https://images.unsplash.com/photo-1758691462668-046fd85ceac9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwZGlnaXRhbCUyMGlubm92YXRpb258ZW58MXx8fHwxNzU5MTg2OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: "kamsolo",
      name: "KamsolO",
      tagline: "The Intelligent Co-Pilot for One-Person Businesses",
      description: "An AI-powered CRM designed specifically for solopreneurs who need enterprise-level tools without the complexity or privacy concerns of cloud-based solutions.",
      problem: [
        "Solopreneurs drowning in admin work (emails, proposals, invoicing)",
        "CRMs are expensive, complex, cloud-dependent",
        "Privacy concerns about storing client data externally",
        "No AI assistance for routine business tasks",
        "Spreadsheet chaos for managing leads"
      ],
      solution: "Built offline-first CRM with AI co-pilot, 100% local data storage (IndexedDB), AI assistance for emails, proposals, and invoicing, visual pipeline management, and professional document generation.",
      tech: ["React.js", "IndexedDB", "AI APIs", "PDF Generation"],
      features: [
        { icon: Zap, text: "AI email composer" },
        { icon: FileText, text: "AI proposal generator" },
        { icon: TrendingUp, text: "Visual sales pipeline" },
        { icon: CheckCircle2, text: "Task management" },
        { icon: CreditCard, text: "Invoice creation with AI reminders" },
        { icon: Lock, text: "100% offline capable" }
      ],
      impact: [
        "Perfect for healthcare consultants and freelance nurses",
        "HIPAA-level privacy without enterprise costs",
        "Complete data control and portability",
        "Saves 10+ hours weekly on admin tasks"
      ],
      liveUrl: "https://azure-elk-406338.hostingersite.com",
      image: "https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXRhYmFzZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU5MTUxNzE4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: "qualitstat",
      name: "QualitStat",
      tagline: "Making CQC Compliance Simple and Intelligent",
      description: "A healthcare quality assessment tool designed by someone who understands both clinical requirements and regulatory compliance from the inside.",
      problem: [
        "Care providers struggle with complex CQC Single Assessment Framework",
        "Continuous monitoring requirements overwhelming small practices",
        "Quality statements and evidence gathering confusing",
        "No simple tools to track compliance status",
        "Risk of missing critical assessment areas"
      ],
      solution: "Interactive dashboard for CQC compliance tracking with simplified explanations, quality statement checklists, visual scoring, risk-based assessment scheduling, and automated report generation.",
      tech: ["React.js", "Node.js", "MongoDB", "Data Visualization"],
      features: [
        { icon: Activity, text: "Real-time compliance scoring" },
        { icon: FileText, text: "Evidence tracking workflows" },
        { icon: CheckCircle2, text: "Automated reporting" },
        { icon: TrendingUp, text: "Risk-based scheduling" },
        { icon: Shield, text: "Regulatory updates" },
        { icon: Users, text: "Multi-user access" }
      ],
      impact: [
        "Designed by someone who's been through inspections",
        "Understands what regulators look for",
        "Built for busy healthcare professionals",
        "Reduces compliance preparation time by 60%"
      ],
      liveUrl: "https://qualitstat.co.uk",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1OTE3NTI4OXww&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-teal-500 to-green-500"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl text-[#1E3A8A] mb-4">
            Featured Projects: Real Problems, Real Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Healthcare technology built with clinical insight and technical excellence
          </p>
        </motion.div>

        <div className="space-y-20">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className="overflow-hidden border-2 hover:shadow-2xl transition-shadow">
                {/* Project Header */}
                <div className={`bg-gradient-to-r ${project.color} p-8 md:p-12 text-white`}>
                  <div className="max-w-4xl">
                    <h3 className="text-3xl md:text-4xl mb-3">{project.name}</h3>
                    <p className="text-xl mb-6 text-white/90">{project.tagline}</p>
                    <p className="text-white/80 mb-6">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <Badge key={i} variant="secondary" className="bg-white/20 text-white border-white/30">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8 md:p-12">
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-4 mb-8">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="features">Features</TabsTrigger>
                      <TabsTrigger value="impact">Impact</TabsTrigger>
                      <TabsTrigger value="preview">Preview</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <h4 className="text-xl mb-4 text-[#1E3A8A] flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                              <span className="text-red-600">!</span>
                            </div>
                            The Problem
                          </h4>
                          <ul className="space-y-3">
                            {project.problem.map((item, i) => (
                              <li key={i} className="flex items-start gap-3 text-muted-foreground">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xl mb-4 text-[#1E3A8A] flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                              <CheckCircle2 className="w-5 h-5 text-green-600" />
                            </div>
                            The Solution
                          </h4>
                          <p className="text-muted-foreground leading-relaxed">
                            {project.solution}
                          </p>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="features">
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {project.features.map((feature, i) => {
                          const Icon = feature.icon;
                          return (
                            <Card key={i} className="p-4 border-2 hover:border-primary/50 transition-colors">
                              <div className="flex items-center gap-3">
                                <Icon className="w-5 h-5 text-[#0D9488]" />
                                <span className="text-sm">{feature.text}</span>
                              </div>
                            </Card>
                          );
                        })}
                      </div>
                    </TabsContent>

                    <TabsContent value="impact">
                      <div className="grid md:grid-cols-2 gap-6">
                        {project.impact.map((item, i) => (
                          <Card key={i} className="p-6 border-2 border-[#0D9488]/20 bg-[#0D9488]/5">
                            <div className="flex items-start gap-3">
                              <CheckCircle2 className="w-5 h-5 text-[#0D9488] mt-0.5 flex-shrink-0" />
                              <p className="text-muted-foreground">{item}</p>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="preview">
                      <div className="aspect-video rounded-xl overflow-hidden border-2 border-border">
                        <ImageWithFallback
                          src={project.image}
                          alt={`${project.name} Preview`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </TabsContent>
                  </Tabs>

                  {/* CTA Button */}
                  {project.liveUrl !== "#" && (
                    <div className="mt-8 flex justify-center">
                      <Button 
                        size="lg"
                        className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90"
                        onClick={() => window.open(project.liveUrl, '_blank')}
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Live Demo
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <Card className="p-12 bg-gradient-to-br from-[#1E3A8A]/5 to-[#0D9488]/5 border-2">
            <h3 className="text-2xl md:text-3xl text-[#1E3A8A] mb-4">
              Ready to Build Your Healthcare Solution?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how my unique blend of clinical insight and technical expertise 
              can bring your healthcare technology vision to life.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-[#0D9488] hover:bg-[#0D9488]/90"
                onClick={() => window.open('https://wa.me/447777376871', '_blank')}
              >
                Start a Project
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get in Touch
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}