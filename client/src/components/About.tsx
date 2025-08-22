import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { portfolioData } from '@/data/portfolio';

export default function About() {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gradient mb-4" data-testid="about-title">
            {t('about.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>
        
        <motion.div
          className="grid lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} data-testid="about-image-container">
            <img 
              src="/attached_assets/ydidi.jpg" 
              alt="Youssef DIDI - Administrateur Systèmes & Réseaux" 
              className="rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-500" 
              onError={(e) => {
                // Fallback si l'image n'est pas trouvée
                e.currentTarget.src = "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";
              }}
            />
          </motion.div>
          
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="glass-effect p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6 text-gray-800" data-testid="profile-title">
                {t('about.profileTitle')}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed" data-testid="profile-description">
                {t('about.description')}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {portfolioData.personalInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    className="flex items-center space-x-3"
                    whileHover={{ x: 5 }}
                    data-testid={`personal-info-${index}`}
                  >
                    <div className={`w-3 h-3 rounded-full animate-pulse ${info.color}`}></div>
                    <span className="text-gray-700">{t(info.label)}: {info.value}</span>
                  </motion.div>
                ))}
              </div>
              
              <div className="flex space-x-4">
                <Button
                  className="btn-modern bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                  data-testid="contact-me-button"
                >
                  {t('about.contactMe')}
                </Button>
                <Button
                  variant="outline"
                  className="btn-modern border-2 border-blue-500 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-500 hover:text-white transition-all duration-300"
                  data-testid="view-portfolio-button"
                >
                  {t('about.viewPortfolio')}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
