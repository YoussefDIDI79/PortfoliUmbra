import { motion } from 'framer-motion';
import { Server, Brain, Network, BarChart3, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { portfolioData } from '@/data/portfolio';

export default function Services() {
  const { t } = useLanguage();

  const getIcon = (iconName: string) => {
    const icons = {
      server: Server,
      brain: Brain,
      network: Network,
      analytics: BarChart3,
    };
    return icons[iconName as keyof typeof icons] || Server;
  };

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
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gradient mb-4" data-testid="services-title">
            {t('services.title')}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-6">
            {t('services.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {portfolioData.services.map((service, index) => {
            const IconComponent = getIcon(service.icon);
            
            return (
              <motion.div
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105"
                variants={itemVariants}
                data-testid={`service-item-${index}`}
              >
                {/* Background Gradient */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500"
                  style={{ backgroundColor: service.color }}
                ></div>

                {/* Icon */}
                <motion.div
                  className="relative z-10 mb-6"
                  whileHover={{ rotateY: 180 }}
                  transition={{ duration: 0.6 }}
                >
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: `${service.color}20` }}
                  >
                    <IconComponent 
                      size={32} 
                      style={{ color: service.color }}
                    />
                  </div>
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                    {t(service.title)}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {t(service.description)}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        className="flex items-start space-x-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: featureIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <CheckCircle 
                          size={16} 
                          style={{ color: service.color }}
                          className="mt-1 flex-shrink-0"
                        />
                        <span className="text-gray-700 text-sm leading-relaxed">
                          {t(feature)}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                  <div 
                    className="w-8 h-8 rounded-full"
                    style={{ backgroundColor: service.color }}
                  ></div>
                </div>
                <div className="absolute bottom-4 left-4 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                  <div 
                    className="w-12 h-12 rounded-full"
                    style={{ backgroundColor: service.color }}
                  ></div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}