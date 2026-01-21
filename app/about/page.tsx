"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Users, Globe, ArrowRight, Linkedin } from "lucide-react";

const timeline = [
  {
    year: "2016-2019",
    title: "PhD Research",
    company: "HTWK Leipzig",
    description: "Conducted groundbreaking research on indoor localization systems using wireless sensor networks and neural networks.",
    achievements: ["50% improvement in localization accuracy", "Published research papers", "Supervised student projects"],
  },
  {
    year: "2020-2021",
    title: "Hardware Testing Engineer",
    company: "ALTEN (BMW Project)",
    description: "Led testing and validation of electrical requirements for BMW's Battery Management System.",
    achievements: ["Established in-house testing laboratory", "ISTQB & ISO standards compliance", "Zero critical bugs in production"],
  },
  {
    year: "2021-2024",
    title: "Software Engineering Consultant",
    company: "Robert Bosch GmbH",
    description: "Developed software solutions and led ADAS projects for automotive industry leaders.",
    achievements: ["Paramify tool for 10+ projects", "50% memory footprint reduction", "CI/CD pipeline automation"],
  },
  {
    year: "2025-Present",
    title: "Senior Consultant Project Lead",
    company: "ALTEN (Mercedes-Benz)",
    description: "Leading the Telematic Control Unit (TCU) Connectivity Testing project for Mercedes-Benz.",
    achievements: ["Critical connectivity systems", "Team leadership", "Industry best practices"],
  },
  {
    year: "2025",
    title: "Senior Software Engineer",
    company: "QuiX Quantum",
    description: "Contributing to cutting-edge quantum computing software development in Stuttgart.",
    achievements: ["Quantum technologies", "Advanced systems", "Innovation at scale"],
  },
];

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We deliver world-class engineering backed by PhD research and tier-1 industry experience.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with clients, ensuring transparency and alignment throughout every project.",
  },
  {
    icon: Globe,
    title: "Global Perspective",
    description: "With operations in Tunisia and Germany, we bring international expertise to every engagement.",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="section bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-10"></div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-20"
          >
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              About <span className="gradient-text">CleverTec Engineering</span>
            </h1>
            
            <p className="text-xl text-white/70 leading-relaxed">
              Born from a vision to bring world-class engineering expertise to organizations
              driving the future of intelligent systems. We combine academic excellence with
              proven industry experience from Bosch, Mercedes-Benz, and beyond.
            </p>
          </motion.div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass p-6 rounded-xl border border-white/10 text-center"
                >
                  <Icon size={40} className="text-primary mx-auto mb-4" />
                  <h3 className="font-display text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-white/70 text-sm">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="section bg-surface">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: Image Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass rounded-2xl p-8 border border-white/10 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4 flex items-center justify-center">
                    <span className="text-5xl font-bold">AG</span>
                  </div>
                  <p className="text-white/60 text-sm">[Professional Photo Placeholder]</p>
                </div>
              </div>
            </motion.div>

            {/* Right: Founder Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-4xl font-bold mb-4">
                Meet the <span className="gradient-text">Founder</span>
              </h2>
              
              <h3 className="text-2xl font-semibold mb-2">Dr. Amir Guidara</h3>
              <p className="text-primary mb-6">Founder & Principal Engineer</p>
              
              <p className="text-white/80 leading-relaxed mb-6">
                With a PhD in Wireless Sensor Networks from HTWK Leipzig and over 5 years
                of hands-on experience at industry giants like Robert Bosch GmbH, Mercedes-Benz,
                and ALTEN, Dr. Guidara brings unparalleled expertise to CleverTec Engineering.
              </p>
              
              <p className="text-white/80 leading-relaxed mb-8">
                His unique combination of academic rigor and real-world engineering has resulted
                in systems deployed in production vehicles, AI models with 50% accuracy improvements,
                and innovative solutions that push the boundaries of automotive and AI technology.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3">
                  <Award size={20} className="text-success" />
                  <span className="text-white/80">PhD in Wireless Sensor Networks & IoT</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Award size={20} className="text-success" />
                  <span className="text-white/80">5+ Years at Tier-1 Companies</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Award size={20} className="text-success" />
                  <span className="text-white/80">Published Researcher</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Award size={20} className="text-success" />
                  <span className="text-white/80">ISTQB Certified Professional</span>
                </div>
              </div>

              <a
                href="https://www.linkedin.com/in/amir-guidara/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3 glass rounded-lg border border-white/10 
                           hover:border-primary/50 transition-all duration-300 hover:scale-105"
              >
                <Linkedin size={20} className="text-primary" />
                <span>Connect on LinkedIn</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold mb-4">
              Journey to <span className="gradient-text">Excellence</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              A timeline of experience, innovation, and impact across leading organizations
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative pl-8 pb-8 border-l-2 border-primary/30 last:border-0"
              >
                {/* Timeline dot */}
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary border-4 border-background"></div>
                
                <div className="glass p-6 rounded-xl border border-white/10">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-primary text-sm font-semibold mb-1">{item.year}</p>
                      <h3 className="font-display text-xl font-bold">{item.title}</h3>
                      <p className="text-white/60 text-sm">{item.company}</p>
                    </div>
                  </div>
                  
                  <p className="text-white/80 mb-4">{item.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {item.achievements.map((achievement, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-surface/50 rounded-full text-xs text-white/70 border border-white/10"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="section bg-surface">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl font-bold mb-4">
              Global <span className="gradient-text">Presence</span>
            </h2>
            <p className="text-white/60">
              Operating across two continents to serve clients worldwide
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass p-8 rounded-xl border border-white/10 text-center"
            >
              <div className="text-5xl mb-4">🇹🇳</div>
              <h3 className="font-display text-2xl font-bold mb-2">Tunisia Office</h3>
              <p className="text-white/60 mb-4">North Africa Hub</p>
              <p className="text-white/80 text-sm">
                Strategic location for serving African and Middle Eastern markets with competitive rates and multilingual support.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass p-8 rounded-xl border border-white/10 text-center"
            >
              <div className="text-5xl mb-4">🇩🇪</div>
              <h3 className="font-display text-2xl font-bold mb-2">Germany Office</h3>
              <p className="text-white/60 mb-4">European Operations</p>
              <p className="text-white/80 text-sm">
                Direct presence in Europe's engineering heartland, enabling close collaboration with automotive and tech industry leaders.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-background">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-display text-4xl font-bold mb-6">
              Ready to Work Together?
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Let's discuss how CleverTec can bring world-class engineering to your next project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-primary to-accent 
                         text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 
                         transition-all duration-300 hover:scale-105"
            >
              <span>Get In Touch</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
