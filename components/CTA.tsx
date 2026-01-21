"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail, Linkedin } from "lucide-react";

export default function CTA() {
  return (
    <section className="section bg-surface relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Main content */}
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Ready to Engineer Your
            <br />
            <span className="gradient-text">Next Breakthrough?</span>
          </h2>

          <p className="text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Let's discuss how CleverTec can bring world-class engineering expertise
            to your next project. From automotive innovation to AI transformation.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/contact"
              className="group px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold 
                         rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 
                         hover:scale-105 active:scale-95 flex items-center space-x-2"
            >
              <span>Start a Conversation</span>
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>

            <Link
              href="/services"
              className="px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg 
                         hover:bg-primary hover:text-background transition-all duration-300 
                         hover:scale-105 active:scale-95"
            >
              Explore Our Services
            </Link>
          </div>

          {/* Contact Options */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <motion.a
              href="mailto:am.guidara@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass p-6 rounded-xl border border-white/10 hover:border-primary/50 
                         transition-all duration-300 flex items-center space-x-4 group"
            >
              <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                <Mail size={24} className="text-primary" />
              </div>
              <div className="text-left">
                <div className="text-sm text-white/60 mb-1">Email Us</div>
                <div className="font-semibold">am.guidara@gmail.com</div>
              </div>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/amir-guidara/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass p-6 rounded-xl border border-white/10 hover:border-primary/50 
                         transition-all duration-300 flex items-center space-x-4 group"
            >
              <div className="p-3 bg-accent/20 rounded-lg group-hover:bg-accent/30 transition-colors">
                <Linkedin size={24} className="text-accent" />
              </div>
              <div className="text-left">
                <div className="text-sm text-white/60 mb-1">Connect on</div>
                <div className="font-semibold">LinkedIn</div>
              </div>
            </motion.a>
          </div>

          {/* Additional info */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 text-white/40 text-sm"
          >
            Response time: Within 24 hours · Global team · Tunisia 🇹🇳 · Germany 🇩🇪
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
