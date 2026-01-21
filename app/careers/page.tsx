"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Users, Rocket, Award, Globe } from "lucide-react";

const benefits = [
  {
    icon: Rocket,
    title: "Cutting-Edge Projects",
    description: "Work on advanced automotive, AI, and IoT systems for industry-leading clients.",
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    description: "Learn directly from PhD-level engineers with tier-1 company experience.",
  },
  {
    icon: Globe,
    title: "Global Opportunities",
    description: "Collaborate across Tunisia and Germany with international client exposure.",
  },
  {
    icon: Award,
    title: "Continuous Growth",
    description: "Access to training, conferences, and career development programs.",
  },
];

export default function CareersPage() {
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
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              Join Our <span className="gradient-text">Team</span>
            </h1>
            
            <p className="text-xl text-white/70 leading-relaxed">
              Build the future of intelligent systems with a team of world-class engineers.
              We're always looking for talented individuals who share our passion for excellence.
            </p>
          </motion.div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass p-8 rounded-xl border border-white/10 hover:border-primary/30 transition-all duration-300"
                >
                  <Icon size={40} className="text-primary mb-4" />
                  <h3 className="font-display text-xl font-bold mb-3">{benefit.title}</h3>
                  <p className="text-white/70">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Current Openings */}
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
              Current <span className="gradient-text">Openings</span>
            </h2>
            <p className="text-white/60">
              We're building our team. Check back soon for open positions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <div className="glass p-12 rounded-2xl border border-white/10 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full 
                              flex items-center justify-center mx-auto mb-6">
                <Rocket size={40} className="text-white" />
              </div>
              
              <h3 className="font-display text-2xl font-bold mb-4">
                Positions Coming Soon
              </h3>
              
              <p className="text-white/70 mb-8 max-w-xl mx-auto">
                As CleverTec grows, we'll be hiring talented engineers across automotive,
                AI/ML, embedded systems, and software development. We're particularly interested
                in individuals with:
              </p>

              <div className="grid md:grid-cols-2 gap-4 mb-8 text-left max-w-2xl mx-auto">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <span className="text-white/80 text-sm">Automotive engineering experience</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <span className="text-white/80 text-sm">AI/ML model development</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <span className="text-white/80 text-sm">Embedded systems programming</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <span className="text-white/80 text-sm">Cloud architecture expertise</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-white/60 text-sm">
                  Don't see your perfect role? We'd still love to hear from you.
                </p>
                
                <Link
                  href="/contact"
                  className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-primary to-accent 
                             text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 
                             transition-all duration-300 hover:scale-105"
                >
                  <span>Send Your Resume</span>
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="section bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="font-display text-4xl font-bold mb-8 text-center">
              Our <span className="gradient-text">Culture</span>
            </h2>

            <div className="space-y-8">
              <div className="glass p-8 rounded-xl border border-white/10">
                <h3 className="font-semibold text-xl mb-3">Excellence Without Ego</h3>
                <p className="text-white/70">
                  We pursue world-class engineering while fostering a collaborative environment
                  where everyone's ideas are valued. Learning and growth matter more than titles.
                </p>
              </div>

              <div className="glass p-8 rounded-xl border border-white/10">
                <h3 className="font-semibold text-xl mb-3">Innovation at the Core</h3>
                <p className="text-white/70">
                  We encourage experimentation and creative problem-solving. Whether it's a new
                  AI algorithm or an unconventional system architecture, we embrace bold ideas.
                </p>
              </div>

              <div className="glass p-8 rounded-xl border border-white/10">
                <h3 className="font-semibold text-xl mb-3">Work-Life Integration</h3>
                <p className="text-white/70">
                  We believe great engineering requires fresh minds. Flexible working arrangements,
                  remote options, and respect for personal time are fundamental to how we operate.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
