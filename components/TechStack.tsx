"use client";

import { motion } from "framer-motion";

const technologies = {
  "Languages": ["Python", "C/C++", "Java", "TypeScript", "Scala"],
  "AI/ML": ["TensorFlow", "Keras", "PyTorch", "Scikit-learn", "OpenCV"],
  "Automotive": ["ADAS", "Paramify", "AOS", "ROS", "CAN Bus"],
  "Cloud & DevOps": ["Docker", "Kubernetes", "Jenkins", "CI/CD", "Azure"],
  "IoT & Embedded": ["Arduino", "Raspberry Pi", "MQTT", "Embedded Linux", "RTOS"],
  "Testing": ["Pytest", "Gtest", "Robot Framework", "ISTQB", "ISO Standards"],
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

export default function TechStack() {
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
            Technology <span className="gradient-text">Mastery</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Comprehensive technical expertise across the entire engineering stack
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(technologies).map(([category, techs], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="glass p-6 rounded-xl border border-white/10 hover:border-primary/30 transition-all duration-300"
            >
              <h3 className="font-display text-xl font-bold mb-4 text-primary">
                {category}
              </h3>
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {techs.map((tech, index) => (
                  <motion.div
                    key={index}
                    variants={item}
                    whileHover={{ scale: 1.1 }}
                    className="px-3 py-1.5 bg-surface/50 rounded-lg text-sm text-white/80 
                               border border-white/10 hover:border-primary hover:text-primary 
                               transition-all duration-200 cursor-default"
                  >
                    {tech}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-white/60 mb-6">
            And many more technologies tailored to your specific needs
          </p>
          <div className="inline-flex items-center space-x-2 px-6 py-3 glass rounded-full border border-primary/30">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Continuously Expanding Our Toolkit</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
