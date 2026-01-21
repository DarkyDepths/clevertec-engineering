"use client";

import Link from "next/link";
import { Linkedin, Mail, MapPin } from "lucide-react";

const footerLinks = {
  services: [
    { label: "Automotive Engineering", href: "/services/automotive-engineering" },
    { label: "AI & Machine Learning", href: "/services/ai-machine-learning" },
    { label: "Software Development", href: "/services/software-development" },
    { label: "Technical Consulting", href: "/services/technical-consulting" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-white/10">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold gradient-text mb-2">
                CLEVERTEC
              </h3>
              <p className="text-muted text-sm tracking-widest">ENGINEERING</p>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Engineering Intelligence Into Motion. Elite solutions for automotive, AI, and next-generation intelligent systems.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com/in/amir-guidara/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-surface border border-white/10 rounded-lg hover:border-primary 
                           hover:text-primary transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:am.guidara@gmail.com"
                className="p-2 bg-surface border border-white/10 rounded-lg hover:border-primary 
                           hover:text-primary transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Global Presence</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Tunisia Office</p>
                  <p className="text-white/60 text-sm">North Africa Hub</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-accent mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Germany Office</p>
                  <p className="text-white/60 text-sm">European Operations</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/40 text-sm">
              © {currentYear} CleverTec Engineering. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-white/40 hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-white/40 hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
