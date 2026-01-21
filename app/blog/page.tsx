"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";

// Placeholder blog posts - replace with real content later
const blogPosts = [
  {
    title: "The Future of Autonomous Driving: Challenges and Opportunities",
    excerpt: "Exploring the technical challenges in ADAS development and the path forward for fully autonomous vehicles.",
    date: "Coming Soon",
    author: "Dr. Amir Guidara",
    category: "Automotive",
    readTime: "8 min read",
  },
  {
    title: "Optimizing Neural Networks for Edge Devices",
    excerpt: "Strategies for deploying AI models on resource-constrained embedded systems without sacrificing accuracy.",
    date: "Coming Soon",
    author: "Dr. Amir Guidara",
    category: "AI/ML",
    readTime: "6 min read",
  },
  {
    title: "Building Scalable IoT Architectures",
    excerpt: "Best practices for designing wireless sensor networks that scale from prototype to production.",
    date: "Coming Soon",
    author: "Dr. Amir Guidara",
    category: "IoT",
    readTime: "10 min read",
  },
];

export default function BlogPage() {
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
              Engineering <span className="gradient-text">Insights</span>
            </h1>
            
            <p className="text-xl text-white/70 leading-relaxed">
              Deep technical articles, industry insights, and lessons learned from working
              on cutting-edge automotive and AI projects.
            </p>
          </motion.div>

          {/* Coming Soon Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto mb-16"
          >
            <div className="glass p-8 rounded-xl border border-primary/30 text-center">
              <h2 className="font-display text-2xl font-bold mb-3">
                Blog Coming Soon! 🚀
              </h2>
              <p className="text-white/70 mb-6">
                We're currently preparing in-depth technical articles covering automotive engineering,
                AI/ML, IoT systems, and software development best practices. Stay tuned!
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 text-primary hover:text-accent transition-colors"
              >
                <span className="font-semibold">Get notified when we publish</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>

          {/* Upcoming Posts Preview */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-6 rounded-xl border border-white/10 hover:border-primary/30 
                           transition-all duration-300 opacity-60"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-primary/20 rounded-full text-xs text-primary font-semibold">
                    {post.category}
                  </span>
                  <span className="text-xs text-white/40">{post.readTime}</span>
                </div>

                <h3 className="font-display text-xl font-bold mb-3">{post.title}</h3>
                <p className="text-white/70 text-sm mb-4">{post.excerpt}</p>

                <div className="flex items-center justify-between text-xs text-white/50">
                  <div className="flex items-center space-x-2">
                    <User size={14} />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section bg-surface">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="font-display text-3xl font-bold mb-4">
              Stay Updated
            </h2>
            <p className="text-white/70 mb-8">
              Be the first to know when we publish new technical insights and industry analysis.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-primary to-accent 
                         text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 
                         transition-all duration-300 hover:scale-105"
            >
              <span>Contact Us for Updates</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
