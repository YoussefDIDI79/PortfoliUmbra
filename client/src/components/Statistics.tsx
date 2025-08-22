import { motion } from 'framer-motion';
import { Calendar, Code, Award, Wrench } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { portfolioData } from '@/data/portfolio';

export default function Statistics() {
  const { t } = useLanguage();

  const getIcon = (iconName: string) => {
    const icons = {
      calendar: Calendar,
      code: Code,
      award: Award,
      tools: Wrench,
    };
    return icons[iconName as keyof typeof icons] || Code;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {portfolioData.statistics.map((stat, index) => {
            const IconComponent = getIcon(stat.icon);
            
            return (
              <motion.div
                key={index}
                className="text-center"
                variants={itemVariants}
                data-testid={`stat-item-${index}`}
              >
                <motion.div
                  className="mb-4 flex justify-center"
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.1 
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <IconComponent className="text-white" size={28} />
                  </div>
                </motion.div>
                
                <motion.h3 
                  className="text-3xl lg:text-4xl font-bold text-white mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 200 
                  }}
                  viewport={{ once: true }}
                >
                  {stat.number}
                </motion.h3>
                
                <p className="text-blue-100 font-medium">
                  {t(stat.label)}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}