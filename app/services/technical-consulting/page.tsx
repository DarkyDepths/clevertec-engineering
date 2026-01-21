"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Lightbulb, CheckCircle2, ArrowRight, Target, Zap, Users } from "lucide-react";

const capabilities = [
  {
    icon: Target,
    title: "System Architecture",
    description: "Comprehensive architecture reviews, design patterns, and scalability planning for complex systems.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Code profiling, bottleneck identification, and optimization strategies for maximum efficiency.",
  },
  {
    icon: Users,
    title: "Technical Leadership",
    description: "R&D project management, team mentorship, and strategic technology planning.",
  },
];

const services = [
  "System Architecture Design & Review",
  "Performance Optimization & Tuning",
  "Code Quality Audits",
  "Technology Stack Selection",
  "R&D Project Leadership",
  "Technical Training & Mentorship",
  "DevOps & CI/CD Strategy",
  "Security & Compliance Assessment",
  "Technical Due Diligence",
  "Innovation Workshops",
];

export default function TechnicalConsultingPage() {
  return (
    <main className="pt-20">
      <section className="section bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-10"></div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 mb-6">
              <Lightbulb size={48} className="text-white" />
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              Technical <span className="gradient-text">Consulting</span>
            </h1>
            
            <p className="text-xl text-white/70 leading-relaxed mb-8">
              Strategic technical guidance from architecture design to performance optimization,
              leveraging years of experience at industry-leading companies.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">Architecture Review</span>
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">Performance Tuning</span>
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">R&D Leadership</span>
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">Team Mentorship</span>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass p-6 rounded-xl border border-white/10 hover:border-yellow-500/50 transition-all duration-300"
                >
                  <Icon size={32} className="text-yellow-500 mb-4" />
                  <h3 className="font-display text-xl font-bold mb-3">{capability.title}</h3>
                  <p className="text-white/70 text-sm">{capability.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-3xl font-bold mb-8">
                Consulting <span className="gradient-text">Services</span>
              </h2>
              
              <div className="space-y-3">
                {services.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 size={20} className="text-success mt-1 flex-shrink-0" />
                    <span className="text-white/80">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-xl border border-yellow-500/20">
                <p className="text-sm font-semibold mb-2">Proven Track Record</p>
                <p className="text-white/70 text-sm">
                  Led critical projects at Bosch and Mercedes-Benz, guiding teams through
                  complex technical challenges and delivering excellence.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-3xl font-bold mb-8">
                Why Choose Us
              </h2>
              
              <div className="space-y-6">
                <div className="glass p-6 rounded-xl border border-white/10">
                  <h3 className="font-semibold text-lg mb-2">Real-World Experience</h3>
                  <p className="text-white/70 text-sm">
                    Hands-on experience at tier-1 companies solving production-level challenges at scale.
                  </p>
                </div>
                
                <div className="glass p-6 rounded-xl border border-white/10">
                  <h3 className="font-semibold text-lg mb-2">Academic Rigor</h3>
                  <p className="text-white/70 text-sm">
                    PhD-level research expertise combined with practical engineering knowledge.
                  </p>
                </div>
                
                <div className="glass p-6 rounded-xl border border-white/10">
                  <h3 className="font-semibold text-lg mb-2">Holistic Approach</h3>
                  <p className="text-white/70 text-sm">
                    We consider technical, business, and human factors for sustainable solutions.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-display text-4xl font-bold mb-6">
              Ready for Strategic Technical Guidance?
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Let's discuss how we can optimize your systems, architecture, and team performance.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 
                         text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-yellow-500/50 
                         transition-all duration-300 hover:scale-105"
            >
              <span>Schedule Consultation</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
