import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { portfolioData } from '@/data/portfolio';

export default function Testimonials() {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gradient mb-4" data-testid="testimonials-title">
            {t('testimonials.title')}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-6">
            {t('testimonials.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {portfolioData.testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105 relative"
              variants={itemVariants}
              data-testid={`testimonial-item-${index}`}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote size={48} className="text-blue-500" />
              </div>

              {/* Stars Rating */}
              <div className="flex space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, starIndex) => (
                  <motion.div
                    key={starIndex}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: starIndex * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Star className="text-yellow-400 fill-current" size={20} />
                  </motion.div>
                ))}
              </div>

              {/* Message */}
              <p className="text-gray-700 leading-relaxed mb-6 relative z-10">
                "{t(testimonial.message)}"
              </p>

              {/* Client Info */}
              <div className="flex items-center space-x-4">
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src={testimonial.avatar} 
                    alt={t(testimonial.name)}
                    className="w-12 h-12 rounded-full object-cover shadow-lg"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500/20 to-purple-500/20"></div>
                </motion.div>
                
                <div>
                  <h4 className="font-semibold text-gray-800">
                    {t(testimonial.name)}
                  </h4>
                  <p className="text-sm text-blue-600 font-medium">
                    {t(testimonial.role)}
                  </p>
                  <p className="text-xs text-gray-500">
                    {t(testimonial.company)}
                  </p>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute bottom-4 left-4 w-8 h-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}