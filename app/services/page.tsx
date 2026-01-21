"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Car, Brain, Code, Lightbulb, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Automotive Engineering",
    slug: "automotive-engineering",
    description:
      "Next-generation automotive solutions from ADAS to electric vehicle systems, backed by experience at Bosch and Mercedes-Benz.",
    features: [
      "ADAS & Autonomous Driving Systems",
      "Battery Management Systems (BMS)",
      "V2X Connectivity & Telematics",
      "Embedded Software Development",
      "Hardware-in-the-Loop (HIL) Testing",
      "ISO 26262 Functional Safety",
    ],
    technologies: ["C/C++", "Paramify", "AOS", "ROS", "CAN Bus", "AUTOSAR"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    slug: "ai-machine-learning",
    description:
      "Cutting-edge AI solutions from predictive analytics to computer vision, powered by research expertise and industrial applications.",
    features: [
      "Deep Learning Model Development",
      "Computer Vision & Image Processing",
      "Predictive Analytics & Forecasting",
      "Natural Language Processing",
      "AI System Integration",
      "Model Optimization & Deployment",
    ],
    technologies: ["TensorFlow", "PyTorch", "Keras", "OpenCV", "Scikit-learn", "MLOps"],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Code,
    title: "Software Development",
    slug: "software-development",
    description:
      "High-performance software solutions from embedded systems to cloud-native applications, designed for scalability and reliability.",
    features: [
      "Embedded Systems Programming",
      "IoT Architecture & Implementation",
      "Cloud-Native Application Development",
      "Real-Time Operating Systems (RTOS)",
      "Microservices Architecture",
      "CI/CD Pipeline Automation",
    ],
    technologies: ["Python", "Java", "Docker", "Kubernetes", "Azure", "Raspberry Pi"],
    color: "from-green-500 to-teal-500",
  },
  {
    icon: Lightbulb,
    title: "Technical Consulting",
    slug: "technical-consulting",
    description:
      "Strategic technical guidance from architecture design to performance optimization, leveraging decades of combined industry experience.",
    features: [
      "System Architecture Review",
      "Performance Optimization",
      "Code Audits & Quality Assurance",
      "Technology Strategy & Roadmapping",
      "R&D Project Leadership",
      "Technical Training & Mentorship",
    ],
    technologies: ["System Design", "DevOps", "Agile", "ISTQB", "ISO Standards", "Best Practices"],
    color: "from-orange-500 to-yellow-500",
  },
];

export default function ServicesPage() {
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
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed">
              Comprehensive engineering solutions powered by world-class experience
              from Bosch, Mercedes-Benz, and cutting-edge research. We architect
              systems that drive the future of intelligent technology.
            </p>
          </motion.div>

          {/* Services List */}
          <div className="space-y-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link href={`/services/${service.slug}`}>
                    <div
                      className="group glass p-8 md:p-10 rounded-2xl border border-white/10 
                                 hover:border-primary/50 transition-all duration-300 hover:scale-[1.02]"
                    >
                      <div className="grid md:grid-cols-3 gap-8">
                        {/* Left: Icon & Title */}
                        <div className="md:col-span-1">
                          <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color} mb-4`}>
                            <Icon size={40} className="text-white" />
                          </div>
                          <h2 className="font-display text-3xl font-bold mb-3 group-hover:text-primary transition-colors">
                            {service.title}
                          </h2>
                          <p className="text-white/70 mb-4">{service.description}</p>
                          
                          <div className="flex items-center text-primary font-semibold">
                            <span>Learn More</span>
                            <ArrowRight
                              size={20}
                              className="ml-2 group-hover:translate-x-2 transition-transform"
                            />
                          </div>
                        </div>

                        {/* Middle: Features */}
                        <div className="md:col-span-1">
                          <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wide mb-4">
                            Key Capabilities
                          </h3>
                          <ul className="space-y-2">
                            {service.features.map((feature, i) => (
                              <li key={i} className="flex items-start space-x-2">
                                <CheckCircle2 size={18} className="text-success mt-0.5 flex-shrink-0" />
                                <span className="text-white/80 text-sm">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Right: Technologies */}
                        <div className="md:col-span-1">
                          <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wide mb-4">
                            Technologies
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {service.technologies.map((tech, i) => (
                              <span
                                key={i}
                                className="px-3 py-1.5 bg-surface/50 rounded-lg text-xs text-white/80 
                                           border border-white/10 group-hover:border-primary/30 transition-colors"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Glow effect */}
                      <div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 
                                   transition-opacity duration-300 pointer-events-none"
                        style={{ boxShadow: "0 0 60px rgba(6, 182, 212, 0.2)" }}
                      ></div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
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
              Not Sure Which Service You Need?
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Let's discuss your project and find the perfect solution together.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-primary to-accent 
                         text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 
                         transition-all duration-300 hover:scale-105"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
