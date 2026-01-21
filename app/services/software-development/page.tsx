"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Code, CheckCircle2, ArrowRight, Layers, Cloud, Cpu } from "lucide-react";

const capabilities = [
  {
    icon: Cpu,
    title: "Embedded Systems",
    description: "Real-time operating systems, low-power optimization, and hardware integration for IoT and industrial devices.",
  },
  {
    icon: Layers,
    title: "Microservices Architecture",
    description: "Scalable, distributed systems with containerization, orchestration, and cloud-native design patterns.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Azure, AWS, and multi-cloud architectures with serverless computing and infrastructure as code.",
  },
];

const expertise = [
  "Embedded C/C++ Programming",
  "Real-Time Operating Systems (RTOS)",
  "IoT Architecture & Protocols (MQTT, CoAP)",
  "Wireless Sensor Networks",
  "Microservices & API Development",
  "Cloud-Native Applications (Azure, AWS)",
  "Docker & Kubernetes Orchestration",
  "CI/CD Pipeline Automation",
  "Database Design & Optimization",
  "Python Backend Development",
];

export default function SoftwareDevelopmentPage() {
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
            <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-green-500 to-teal-500 mb-6">
              <Code size={48} className="text-white" />
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              Software <span className="gradient-text">Development</span>
            </h1>
            
            <p className="text-xl text-white/70 leading-relaxed mb-8">
              High-performance software solutions from embedded systems to cloud-native applications,
              designed for scalability, reliability, and optimal performance.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">Embedded Systems</span>
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">IoT Solutions</span>
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">Cloud Native</span>
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">Microservices</span>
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
                  className="glass p-6 rounded-xl border border-white/10 hover:border-success/50 transition-all duration-300"
                >
                  <Icon size={32} className="text-success mb-4" />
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
                Development <span className="gradient-text">Expertise</span>
              </h2>
              
              <div className="space-y-3">
                {expertise.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 size={20} className="text-success mt-1 flex-shrink-0" />
                    <span className="text-white/80">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-3xl font-bold mb-8">
                Our Approach
              </h2>
              
              <div className="space-y-6">
                <div className="glass p-6 rounded-xl border border-white/10">
                  <h3 className="font-semibold text-lg mb-2">Clean Architecture</h3>
                  <p className="text-white/70 text-sm">
                    Maintainable, testable code following SOLID principles and industry best practices.
                  </p>
                </div>
                
                <div className="glass p-6 rounded-xl border border-white/10">
                  <h3 className="font-semibold text-lg mb-2">Performance First</h3>
                  <p className="text-white/70 text-sm">
                    Optimized for speed and efficiency, from memory management to algorithmic complexity.
                  </p>
                </div>
                
                <div className="glass p-6 rounded-xl border border-white/10">
                  <h3 className="font-semibold text-lg mb-2">DevOps Integration</h3>
                  <p className="text-white/70 text-sm">
                    Automated testing, continuous integration, and streamlined deployment pipelines.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl font-bold mb-4">Technology Stack</h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {["Python", "C/C++", "Java", "TypeScript", "Go", "Rust", "Docker", "Kubernetes",
              "Azure", "AWS", "PostgreSQL", "MongoDB", "Redis", "RabbitMQ", "Jenkins",
              "Git", "Linux", "Raspberry Pi", "Arduino", "MQTT"].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 glass rounded-lg text-sm border border-white/10 hover:border-success hover:text-success transition-all duration-200"
              >
                {tech}
              </motion.div>
            ))}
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
              Let's Build Something Great Together
            </h2>
            <p className="text-lg text-white/70 mb-8">
              From concept to deployment, we deliver production-ready software that scales.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-success to-primary 
                         text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-success/50 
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
