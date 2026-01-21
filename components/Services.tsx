"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Car, Brain, Code, Lightbulb, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Automotive Engineering",
    description:
      "ADAS systems, battery management, V2X connectivity, and embedded software for next-generation vehicles.",
    features: ["Autonomous Systems", "Electric Vehicles", "Testing & Validation"],
    href: "/services/automotive-engineering",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Predictive analytics, computer vision, neural networks, and AI integration for industrial applications.",
    features: ["Deep Learning", "Computer Vision", "Predictive Models"],
    href: "/services/ai-machine-learning",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Code,
    title: "Software Development",
    description:
      "High-performance embedded systems, IoT architectures, cloud-native applications, and DevOps automation.",
    features: ["Embedded Systems", "IoT Solutions", "Cloud Native"],
    href: "/services/software-development",
    color: "from-green-500 to-teal-500",
  },
  {
    icon: Lightbulb,
    title: "Technical Consulting",
    description:
      "System architecture design, performance optimization, R&D leadership, and technology strategy.",
    features: ["Architecture Review", "Performance Tuning", "R&D Leadership"],
    href: "/services/technical-consulting",
    color: "from-orange-500 to-yellow-500",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Services() {
  return (
    <section className="section bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-background opacity-10"></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            End-to-end engineering solutions powered by world-class experience
            from Bosch, Mercedes-Benz, and cutting-edge research.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div key={index} variants={item}>
                <Link href={service.href}>
                  <div
                    className="group relative p-8 glass rounded-2xl card-hover h-full 
                               border border-white/10 hover:border-primary/50 transition-all duration-300"
                  >
                    {/* Icon */}
                    <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color} mb-6`}>
                      <Icon size={32} className="text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="font-display text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-white/70 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.features.map((feature, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-surface/50 rounded-full text-xs text-white/80 
                                     border border-white/10"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Arrow */}
                    <div className="flex items-center text-primary font-semibold text-sm">
                      <span>Learn More</span>
                      <ArrowRight
                        size={16}
                        className="ml-2 group-hover:translate-x-2 transition-transform"
                      />
                    </div>

                    {/* Glow effect on hover */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 
                                 transition-opacity duration-300 pointer-events-none"
                      style={{
                        boxShadow: "0 0 40px rgba(6, 182, 212, 0.2)",
                      }}
                    ></div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <Link
            href="/services"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-primary to-accent 
                       text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 
                       transition-all duration-300 hover:scale-105"
          >
            <span>View All Services</span>
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
