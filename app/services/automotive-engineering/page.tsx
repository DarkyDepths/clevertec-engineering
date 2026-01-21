"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Car, CheckCircle2, ArrowRight, Zap, Shield, Cpu } from "lucide-react";

const capabilities = [
  {
    icon: Zap,
    title: "ADAS & Autonomous Systems",
    description: "Advanced driver-assistance systems with sensor fusion, path planning, and decision-making algorithms.",
  },
  {
    icon: Shield,
    title: "Functional Safety (ISO 26262)",
    description: "Safety-critical system development compliant with automotive industry standards.",
  },
  {
    icon: Cpu,
    title: "Embedded Software",
    description: "Real-time embedded systems for ECUs, battery management, and vehicle control units.",
  },
];

const expertise = [
  "ADAS Development & Integration",
  "Battery Management Systems (BMS)",
  "Electric Vehicle (EV) Architecture",
  "V2X Communication Protocols",
  "Telematics & Connected Car Solutions",
  "Paramify Code Generation",
  "Automotive OS (AOS) Development",
  "Hardware-in-the-Loop (HIL) Testing",
  "CAN Bus & LIN Protocol Implementation",
  "AUTOSAR Architecture Design",
];

const projects = [
  {
    title: "Mercedes-Benz Connectivity Testing",
    description: "Led the Telematic Control Unit (TCU) connectivity testing project, ensuring seamless integration with vehicle systems.",
    impact: "Zero critical bugs in production",
  },
  {
    title: "BMW Battery Management System",
    description: "Developed and validated electrical requirements for advanced battery management systems with comprehensive testing protocols.",
    impact: "Enhanced reliability and performance",
  },
  {
    title: "Paramify ADAS Tool",
    description: "Contributed to modular backend code generator for ADAS systems used in 10+ automotive projects at Bosch.",
    impact: "50% reduction in memory footprint",
  },
];

export default function AutomotiveEngineeringPage() {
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
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 mb-6">
              <Car size={48} className="text-white" />
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              Automotive <span className="gradient-text">Engineering</span>
            </h1>
            
            <p className="text-xl text-white/70 leading-relaxed mb-8">
              Next-generation automotive solutions from ADAS to electric vehicle systems,
              backed by hands-on experience at Bosch and Mercedes-Benz.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">
                ADAS Development
              </span>
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">
                Battery Management
              </span>
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">
                ISO 26262
              </span>
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">
                V2X Connectivity
              </span>
            </div>
          </motion.div>

          {/* Capabilities */}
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
                  className="glass p-6 rounded-xl border border-white/10 hover:border-primary/50 transition-all duration-300"
                >
                  <Icon size={32} className="text-primary mb-4" />
                  <h3 className="font-display text-xl font-bold mb-3">{capability.title}</h3>
                  <p className="text-white/70 text-sm">{capability.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="section bg-surface">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Left: Expertise List */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-3xl font-bold mb-8">
                Our Automotive <span className="gradient-text">Expertise</span>
              </h2>
              
              <div className="space-y-3">
                {expertise.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 size={20} className="text-success mt-1 flex-shrink-0" />
                    <span className="text-white/80">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl border border-primary/20">
                <p className="text-sm font-semibold mb-2">Industry Experience</p>
                <p className="text-white/70 text-sm">
                  Direct experience working on production systems at Robert Bosch GmbH
                  and Mercedes-Benz, ensuring industry-standard quality and reliability.
                </p>
              </div>
            </motion.div>

            {/* Right: Project Highlights */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-3xl font-bold mb-8">
                Project Highlights
              </h2>
              
              <div className="space-y-6">
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="glass p-6 rounded-xl border border-white/10 hover:border-primary/30 transition-all duration-300"
                  >
                    <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
                    <p className="text-white/70 text-sm mb-3">{project.description}</p>
                    <div className="flex items-center space-x-2">
                      <Zap size={16} className="text-success" />
                      <span className="text-success text-sm font-medium">{project.impact}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="section bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl font-bold mb-4">
              Technologies & Tools
            </h2>
            <p className="text-white/60">
              Comprehensive automotive technology stack
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {["C/C++", "Python", "Paramify", "AUTOSAR", "CAN Bus", "LIN", "FlexRay",
              "Automotive OS (AOS)", "Robot Operating System (ROS)", "Model-Based Design",
              "MATLAB/Simulink", "Vector CANoe", "dSPACE", "ISTQB", "ISO 26262"].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 glass rounded-lg text-sm border border-white/10 hover:border-primary hover:text-primary transition-all duration-200"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              Ready to Accelerate Your Automotive Project?
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Let's discuss how we can bring world-class automotive engineering expertise to your next innovation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-primary to-accent 
                         text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 
                         transition-all duration-300 hover:scale-105"
            >
              <span>Start Your Project</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
