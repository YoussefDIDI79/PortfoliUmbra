import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export default function Footer() {
  const { t } = useLanguage();

  const navLinks = [
    { href: '#home', key: 'nav.home' },
    { href: '#about', key: 'nav.about' },
    { href: '#experience', key: 'nav.experience' },
    { href: '#projects', key: 'nav.projects' },
    { href: '#services', key: 'nav.services' },
    { href: '#skills', key: 'nav.skills' },
    { href: '#contact', key: 'nav.contact' },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gradient mb-4" data-testid="footer-logo">
            Youssef DIDI
          </h3>
          <p className="text-gray-400 mb-6" data-testid="footer-description">
            {t('hero.subtitle')}
          </p>
          
          <div className="flex justify-center space-x-6 mb-8">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                whileHover={{ y: -2 }}
                data-testid={`footer-nav-${link.href.slice(1)}`}
              >
                {t(link.key)}
              </motion.a>
            ))}
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-4 mb-8">
            <motion.a
              href="https://www.linkedin.com/in/youssefdidi/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300"
              whileHover={{ scale: 1.1, y: -2 }}
              data-testid="footer-linkedin"
            >
              <Linkedin className="text-white" size={18} />
            </motion.a>
            <motion.a
              href="https://github.com/YoussefDIDI79"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-900 transition-colors duration-300"
              whileHover={{ scale: 1.1, y: -2 }}
              data-testid="footer-github"
            >
              <Github className="text-white" size={18} />
            </motion.a>
            <motion.a
              href="mailto:youssefdidi792@gmail.com"
              className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors duration-300"
              whileHover={{ scale: 1.1, y: -2 }}
              data-testid="footer-email"
            >
              <Mail className="text-white" size={18} />
            </motion.a>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-500" data-testid="footer-copyright">
              {t('footer.copyright')}
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
