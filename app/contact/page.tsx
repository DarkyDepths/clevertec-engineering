"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Using Web3Forms (free service) - You'll need to get an access key from https://web3forms.com
    // For now, this sends to am.guidara@gmail.com
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "YOUR_WEB3FORMS_ACCESS_KEY", // Replace with your actual key
        name: formData.name,
        email: formData.email,
        company: formData.company,
        service: formData.service,
        message: formData.message,
        subject: `New CleverTec Inquiry from ${formData.name}`,
        from_name: "CleverTec Contact Form",
      }),
    });

    setIsSubmitting(false);

    if (response.ok) {
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        service: "",
        message: "",
      });
    }
  };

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
              Let's <span className="gradient-text">Connect</span>
            </h1>
            
            <p className="text-xl text-white/70 leading-relaxed">
              Ready to start your project? Have a technical challenge? We'd love to hear from you.
              Expect a response within 24 hours.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {isSubmitted ? (
                <div className="glass p-8 rounded-2xl border border-success/50 text-center">
                  <CheckCircle2 size={64} className="text-success mx-auto mb-6" />
                  <h3 className="font-display text-2xl font-bold mb-4">Message Sent!</h3>
                  <p className="text-white/70 mb-6">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-primary hover:text-accent transition-colors font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl border border-white/10">
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg 
                                   focus:border-primary focus:outline-none transition-colors"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg 
                                   focus:border-primary focus:outline-none transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-medium mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg 
                                   focus:border-primary focus:outline-none transition-colors"
                        placeholder="Your company name"
                      />
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium mb-2">
                        Service of Interest
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg 
                                   focus:border-primary focus:outline-none transition-colors"
                      >
                        <option value="">Select a service</option>
                        <option value="automotive">Automotive Engineering</option>
                        <option value="ai-ml">AI & Machine Learning</option>
                        <option value="software">Software Development</option>
                        <option value="consulting">Technical Consulting</option>
                        <option value="other">Other / Not Sure</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg 
                                   focus:border-primary focus:outline-none transition-colors resize-none"
                        placeholder="Tell us about your project or question..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-8 py-4 bg-gradient-to-r from-primary to-accent text-white 
                                 font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 
                                 transition-all duration-300 hover:scale-105 active:scale-95 
                                 disabled:opacity-50 disabled:cursor-not-allowed flex items-center 
                                 justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <Send size={20} />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-display text-3xl font-bold mb-6">
                  Get In <span className="gradient-text">Touch</span>
                </h2>
                <p className="text-white/70 leading-relaxed">
                  Whether you have a specific project in mind or just want to explore possibilities,
                  we're here to help. Our team typically responds within 24 hours.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-4">
                <a
                  href="mailto:am.guidara@gmail.com"
                  className="glass p-6 rounded-xl border border-white/10 hover:border-primary/50 
                             transition-all duration-300 flex items-start space-x-4 group block"
                >
                  <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                    <Mail size={24} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 mb-1">Email</div>
                    <div className="font-semibold">am.guidara@gmail.com</div>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/amir-guidara/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass p-6 rounded-xl border border-white/10 hover:border-primary/50 
                             transition-all duration-300 flex items-start space-x-4 group block"
                >
                  <div className="p-3 bg-accent/20 rounded-lg group-hover:bg-accent/30 transition-colors">
                    <Linkedin size={24} className="text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 mb-1">LinkedIn</div>
                    <div className="font-semibold">Dr. Amir Guidara</div>
                  </div>
                </a>
              </div>

              {/* Locations */}
              <div>
                <h3 className="font-display text-xl font-bold mb-4">Our Locations</h3>
                
                <div className="space-y-4">
                  <div className="glass p-6 rounded-xl border border-white/10">
                    <div className="flex items-start space-x-3 mb-2">
                      <MapPin size={20} className="text-primary mt-1" />
                      <div>
                        <div className="font-semibold">Tunisia Office</div>
                        <div className="text-sm text-white/60">North Africa Hub</div>
                      </div>
                    </div>
                  </div>

                  <div className="glass p-6 rounded-xl border border-white/10">
                    <div className="flex items-start space-x-3 mb-2">
                      <MapPin size={20} className="text-accent mt-1" />
                      <div>
                        <div className="font-semibold">Germany Office</div>
                        <div className="text-sm text-white/60">Stuttgart, Baden-Württemberg</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response Time */}
              <div className="glass p-6 rounded-xl border border-success/30">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span className="font-semibold text-success">Available Now</span>
                </div>
                <p className="text-sm text-white/70">
                  Average response time: Under 24 hours
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
