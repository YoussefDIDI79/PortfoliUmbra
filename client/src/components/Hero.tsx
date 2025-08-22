import { motion } from 'framer-motion';
import { ArrowRight, Download, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "backOut",
      },
    },
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Modern workspace" 
          className="w-full h-full object-cover" 
        />
      </div>
      
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-6"
          variants={itemVariants}
          data-testid="hero-title"
        >
          <span className="text-gradient">Youssef</span>
          <span className="block text-gray-800">DIDI</span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto"
          variants={itemVariants}
          data-testid="hero-subtitle"
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          variants={itemVariants}
        >
          <Button
            size="lg"
            className="btn-modern bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-glow"
            data-testid="cta-button"
          >
            {t('hero.cta')}
            <ArrowRight className="ml-2" size={20} />
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="btn-modern border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-blue-500 hover:text-blue-600 transition-all duration-300"
            data-testid="download-cv-button"
          >
            <a href="/attached_assets/cv jd (1)_1755836629679.pdf" download="CV_Youssef_DIDI.pdf">
              {t('hero.downloadCV')}
              <Download className="ml-2" size={20} />
            </a>
          </Button>
        </motion.div>

        <motion.div
          className="flex justify-center space-x-6"
          variants={itemVariants}
        >
          {[
            { value: '3+', label: 'hero.stats.experience' },
            { value: '15+', label: 'hero.stats.projects' },
            { value: '10+', label: 'hero.stats.certifications' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              variants={statVariants}
              style={{ animationDelay: `${index * 0.5}s` }}
              whileHover={{ scale: 1.1 }}
              data-testid={`stat-${index}`}
            >
              <div className={`text-2xl font-bold ${
                index === 0 ? 'text-blue-600' : 
                index === 1 ? 'text-purple-600' : 'text-cyan-600'
              }`}>
                {stat.value}
              </div>
              <div className="text-sm text-gray-600">{t(stat.label)}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        data-testid="scroll-indicator"
      >
        <ChevronDown className="text-2xl text-gray-400" />
      </motion.div>
    </section>
  );
}
