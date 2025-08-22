import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Calendar, Star } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export default function ProfileCard() {
  const { t } = useLanguage();

  const containerVariants = {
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

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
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
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          <svg width="100%" height="100%" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#3B82F6" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gradient mb-4" data-testid="profile-card-title">
            Carte de Profil
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          className="flex justify-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="max-w-md w-full"
            variants={cardVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            data-testid="profile-card"
          >
            {/* Main Card */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 relative">
              {/* Card Header with Gradient */}
              <div className="h-32 bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-500 relative">
                <div className="absolute inset-0 bg-black opacity-10"></div>
                <motion.div 
                  className="absolute top-4 right-4 bg-white/20 rounded-full p-2"
                  whileHover={{ rotate: 180 }}
                  transition={{ duration: 0.3 }}
                >
                  <Star className="text-white" size={20} />
                </motion.div>
              </div>

              {/* Profile Image */}
              <div className="relative -mt-16 flex justify-center">
                <motion.div
                  className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  data-testid="profile-image"
                >
                  <img 
                    src="/attached_assets/ydidi.jpg" 
                    alt="Youssef DIDI" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback si l'image n'est pas trouvée
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600"><span class="text-white text-4xl font-bold">YD</span></div>';
                    }}
                  />
                </motion.div>
              </div>

              {/* Card Content */}
              <div className="px-8 pb-8 pt-4">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    Youssef DIDI
                  </h3>
                  <p className="text-blue-600 font-semibold mb-1">
                    {t('hero.subtitle')}
                  </p>
                  <div className="flex justify-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Star className="text-yellow-400 fill-current" size={16} />
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  {[
                    { icon: MapPin, text: 'Rabat, Maroc', color: 'text-blue-500' },
                    { icon: Phone, text: '+212 762 267 007', color: 'text-green-500' },
                    { icon: Mail, text: 'youssefdidi792@gmail.com', color: 'text-purple-500' },
                    { icon: Calendar, text: 'Disponible', color: 'text-cyan-500' },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-300"
                      whileHover={{ x: 5 }}
                      data-testid={`contact-item-${index}`}
                    >
                      <div className={`${item.color} bg-white p-2 rounded-lg shadow-sm`}>
                        <item.icon size={18} />
                      </div>
                      <span className="text-gray-700 font-medium text-sm">
                        {item.text}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-3">
                  <motion.a
                    href="/attached_assets/cv jd (1)_1755836629679.pdf"
                    download="CV_Youssef_DIDI.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    data-testid="download-cv-card-button"
                  >
                    📄 Télécharger CV
                  </motion.a>
                  <div className="grid grid-cols-2 gap-3">
                    <motion.a
                      href="https://www.linkedin.com/in/youssefdidi/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300 text-center text-sm"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      data-testid="linkedin-card-button"
                    >
                      💼 LinkedIn
                    </motion.a>
                    <motion.a
                      href="https://github.com/YoussefDIDI79"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-800 text-white py-3 rounded-xl font-semibold hover:bg-gray-900 transition-all duration-300 text-center text-sm"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      data-testid="github-card-button"
                    >
                      💻 GitHub
                    </motion.a>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 px-8 py-4 border-t border-gray-100">
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>Portfolio 2024</span>
                  <div className="flex space-x-2">
                    {['🏆', '🎯', '💼'].map((emoji, index) => (
                      <motion.span
                        key={index}
                        className="text-lg"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                      >
                        {emoji}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          className="absolute top-10 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-16 h-16 bg-purple-200 rounded-full opacity-20"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>
    </section>
  );
}