import { Mail, Linkedin, Github } from 'lucide-react';
import { motion } from 'motion/react';

type Page = 'home' | 'services' | 'portfolio' | 'about' | 'contact' | 'book-call' | 'admin';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export function Footer({ setCurrentPage }: FooterProps) {
  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0a0a0f] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <motion.div 
            className="md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                style={{ fontFamily: "'Playfair Display', serif" }}>
              Abdelrahman
            </h3>
            <p className="text-gray-400 mb-4">
              Professional digital services for international clients. Specializing in web
              development, security, and digital transformation.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="mailto:abdelrahmanmohamedmokhtar1@outlook.com"
                className="hover:text-indigo-400 transition-colors text-gray-400"
                aria-label="Email"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 transition-colors text-gray-400"
                aria-label="LinkedIn"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 transition-colors text-gray-400"
                aria-label="GitHub"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="hover:text-indigo-400 transition-colors text-left text-gray-400"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('services')}
                  className="hover:text-indigo-400 transition-colors text-left text-gray-400"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('portfolio')}
                  className="hover:text-indigo-400 transition-colors text-left text-gray-400"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="hover:text-indigo-400 transition-colors text-left text-gray-400"
                >
                  About
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="hover:text-indigo-400 transition-colors text-left text-gray-400"
                >
                  Get in Touch
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('book-call')}
                  className="hover:text-indigo-400 transition-colors text-left text-gray-400"
                >
                  Book a Call
                </button>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div 
          className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Abdelrahman. All rights reserved.</p>
          <button
            onClick={() => handleNavClick('admin')}
            className="text-gray-500 hover:text-gray-400 text-xs transition-colors"
          >
            Admin Portal
          </button>
        </motion.div>
      </div>
    </footer>
  );
}