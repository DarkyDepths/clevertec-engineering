"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Brain, CheckCircle2, ArrowRight, Eye, TrendingUp, Network } from "lucide-react";

const capabilities = [
  {
    icon: Eye,
    title: "Computer Vision",
    description: "Advanced image processing, object detection, and visual recognition systems for industrial applications.",
  },
  {
    icon: TrendingUp,
    title: "Predictive Analytics",
    description: "Data-driven forecasting models and decision support systems using machine learning algorithms.",
  },
  {
    icon: Network,
    title: "Neural Networks",
    description: "Deep learning architectures optimized for performance in resource-constrained environments.",
  },
];

const expertise = [
  "Deep Learning Model Development",
  "Computer Vision & Image Processing",
  "Predictive Analytics & Forecasting",
  "Natural Language Processing (NLP)",
  "Time Series Analysis",
  "Anomaly Detection Systems",
  "Model Optimization & Compression",
  "AI System Integration",
  "MLOps & Model Deployment",
  "Transfer Learning & Fine-tuning",
];

const achievements = [
  {
    title: "50% Accuracy Improvement",
    description: "Developed neural network models that reduced localization error by 50% using TensorFlow, Keras, and Scikit-learn.",
    metric: "50% Error Reduction",
  },
  {
    title: "Real-Time Indoor Localization",
    description: "Created energy-efficient protocol using Arduino and wireless sensor networks, extending battery life from 2 to 7 years.",
    metric: "3.5x Battery Life",
  },
  {
    title: "Scalable AI Infrastructure",
    description: "Designed and deployed production-ready ML systems using fog-computing architecture with distributed processing.",
    metric: "Cloud-Scale Performance",
  },
];

export default function AIMLPage() {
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
            <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 mb-6">
              <Brain size={48} className="text-white" />
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              AI & Machine <span className="gradient-text">Learning</span>
            </h1>
            
            <p className="text-xl text-white/70 leading-relaxed mb-8">
              Cutting-edge AI solutions from predictive analytics to computer vision,
              powered by PhD research expertise and proven industrial applications.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">
                Deep Learning
              </span>
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">
                Computer Vision
              </span>
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">
                Predictive Analytics
              </span>
              <span className="px-4 py-2 glass rounded-full text-sm border border-white/10">
                MLOps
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
                  className="glass p-6 rounded-xl border border-white/10 hover:border-accent/50 transition-all duration-300"
                >
                  <Icon size={32} className="text-accent mb-4" />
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
                Our AI/ML <span className="gradient-text">Expertise</span>
              </h2>
              
              <div className="space-y-3">
                {expertise.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 size={20} className="text-success mt-1 flex-shrink-0" />
                    <span className="text-white/80">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-br from-accent/10 to-primary/10 rounded-xl border border-accent/20">
                <p className="text-sm font-semibold mb-2">Research Background</p>
                <p className="text-white/70 text-sm">
                  PhD research in neural networks and machine learning from HTWK Leipzig,
                  with published papers and proven track record of academic excellence.
                </p>
              </div>
            </motion.div>

            {/* Right: Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-3xl font-bold mb-8">
                Proven Results
              </h2>
              
              <div className="space-y-6">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="glass p-6 rounded-xl border border-white/10 hover:border-accent/30 transition-all duration-300"
                  >
                    <h3 className="font-semibold text-lg mb-2">{achievement.title}</h3>
                    <p className="text-white/70 text-sm mb-3">{achievement.description}</p>
                    <div className="flex items-center space-x-2">
                      <TrendingUp size={16} className="text-success" />
                      <span className="text-success text-sm font-medium">{achievement.metric}</span>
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
              AI/ML Technology Stack
            </h2>
            <p className="text-white/60">
              Industry-leading frameworks and tools
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {["TensorFlow", "PyTorch", "Keras", "Scikit-learn", "OpenCV", "Pandas",
              "NumPy", "Matplotlib", "Jupyter", "MLflow", "Kubeflow", "ONNX",
              "Docker", "Kubernetes", "Python", "FastAPI"].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 glass rounded-lg text-sm border border-white/10 hover:border-accent hover:text-accent transition-all duration-200"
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
              Ready to Power Your Business with AI?
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Transform your data into intelligent insights and automated decision-making systems.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-accent to-primary 
                         text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-accent/50 
                         transition-all duration-300 hover:scale-105"
            >
              <span>Discuss Your AI Project</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
