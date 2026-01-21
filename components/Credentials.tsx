"use client";

import { motion } from "framer-motion";
import { Award, Users, Globe, Zap, CheckCircle2 } from "lucide-react";

const stats = [
  { icon: Award, value: "5+", label: "Years at Tier-1" },
  { icon: Users, value: "10+", label: "Major Projects" },
  { icon: Globe, value: "2", label: "Continents" },
  { icon: Zap, value: "50%", label: "Performance Boost" },
];

const credentials = [
  "PhD in Wireless Sensor Networks & IoT",
  "Led Mercedes-Benz Connectivity Testing",
  "Developed AI systems with 50% accuracy improvement",
  "Expertise in ADAS & Autonomous Systems",
  "ISTQB Certified Testing Professional",
  "Published Research in Top Conferences",
];

const approach = [
  {
    step: "01",
    title: "Deep Discovery",
    description: "We understand your technical & business challenges through comprehensive analysis.",
  },
  {
    step: "02",
    title: "Smart Architecture",
    description: "We design scalable, future-proof solutions aligned with industry best practices.",
  },
  {
    step: "03",
    title: "Agile Execution",
    description: "We deliver in iterative sprints with full transparency and continuous feedback.",
  },
  {
    step: "04",
    title: "Quality Assurance",
    description: "We validate against industry standards (ISTQB, ISO) ensuring reliability.",
  },
];

export default function Credentials() {
  return (
    <section className="section bg-surface relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-primary/10 to-transparent blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-accent/10 to-transparent blur-3xl"></div>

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
            Built on <span className="gradient-text">World-Class Experience</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Our founder's journey from academia to industry leaders shapes our approach to engineering excellence.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="glass p-6 rounded-xl text-center border border-white/10 hover:border-primary/50 
                           transition-all duration-300 hover:scale-105"
              >
                <Icon size={32} className="text-primary mx-auto mb-3" />
                <div className="font-display text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-16">
          {/* Credentials */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl font-bold mb-6">
              Proven Track Record
            </h3>
            <div className="space-y-4">
              {credentials.map((credential, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle2 size={20} className="text-success mt-1 flex-shrink-0" />
                  <p className="text-white/80">{credential}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 glass rounded-xl border border-white/10">
              <h4 className="font-semibold mb-3">Trusted by Industry Leaders</h4>
              <div className="flex flex-wrap gap-4">
                <div className="px-4 py-2 bg-surface/50 rounded-lg text-sm font-medium">
                  Robert Bosch GmbH
                </div>
                <div className="px-4 py-2 bg-surface/50 rounded-lg text-sm font-medium">
                  Mercedes-Benz
                </div>
                <div className="px-4 py-2 bg-surface/50 rounded-lg text-sm font-medium">
                  ALTEN Group
                </div>
                <div className="px-4 py-2 bg-surface/50 rounded-lg text-sm font-medium">
                  QuiX Quantum
                </div>
              </div>
            </div>
          </motion.div>

          {/* Approach */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl font-bold mb-6">
              Our Approach
            </h3>
            <div className="space-y-6">
              {approach.map((step, index) => (
                <div key={index} className="flex space-x-4">
                  <div className="flex-shrink-0">
                    <div
                      className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent 
                                 flex items-center justify-center font-display font-bold"
                    >
                      {step.step}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">{step.title}</h4>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl border border-primary/20">
              <p className="text-sm text-white/90 italic">
                "We ensure long-term success through continuous support, optimization, and adaptation to evolving technologies."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
