import { motion } from 'framer-motion';
import { CheckCircle, Building, Calendar, MapPin } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { portfolioData } from '@/data/portfolio';

export default function Experience() {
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gradient mb-4" data-testid="experience-title">
            {t('experience.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          className="grid gap-8 md:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {portfolioData.experience.map((job, index) => (
            <motion.div
              key={index}
              className="relative"
              variants={itemVariants}
              data-testid={`experience-item-${index}`}
            >
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 hover:shadow-3xl transition-all duration-500 transform hover:scale-102">
                <div className="relative">
                  {/* Header with gradient */}
                  <div 
                    className="h-24 relative overflow-hidden"
                    style={{ background: `linear-gradient(135deg, ${job.color}, ${job.color}AA)` }}
                  >
                    <div className="absolute inset-0 bg-black opacity-10"></div>
                    <motion.div 
                      className="absolute top-4 right-4 bg-white/20 rounded-full p-2"
                      whileHover={{ rotate: 180 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Building className="text-white" size={20} />
                    </motion.div>
                    
                    {/* Floating shapes */}
                    <div className="absolute top-2 left-4 w-12 h-12 bg-white/10 rounded-full"></div>
                    <div className="absolute bottom-2 left-16 w-8 h-8 bg-white/15 rounded-full"></div>
                  </div>
                  
                  {/* Main content */}
                  <div className="p-8">
                    <div className="flex flex-col lg:flex-row gap-8 items-start">
                      {/* Image section */}
                      <motion.div 
                        className="lg:w-1/3 w-full"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="relative rounded-2xl overflow-hidden shadow-xl">
                          <img 
                            src={job.image} 
                            alt={`${t(job.title)} workspace`} 
                            className="w-full h-48 lg:h-56 object-cover" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                          
                          {/* Period badge */}
                          <div className="absolute top-4 left-4">
                            <div 
                              className="px-3 py-1 rounded-full text-white text-sm font-semibold shadow-lg"
                              style={{ backgroundColor: job.color }}
                            >
                              {job.period}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                      
                      {/* Content section */}
                      <div className="lg:w-2/3 w-full">
                        <div className="space-y-4">
                          <div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">
                              {t(job.title)}
                            </h3>
                            <div className="flex items-center space-x-2 text-gray-600 mb-4">
                              <MapPin size={16} style={{ color: job.color }} />
                              <span className="font-medium">{t(job.location)}</span>
                            </div>
                          </div>
                          
                          {/* Tasks */}
                          <div className="space-y-3">
                            {job.tasks.map((task: string, taskIndex: number) => (
                              <motion.div
                                key={taskIndex}
                                className="flex items-start space-x-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-300"
                                whileHover={{ x: 5 }}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: taskIndex * 0.1 }}
                                viewport={{ once: true }}
                              >
                                <div 
                                  className="w-6 h-6 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0"
                                  style={{ backgroundColor: `${job.color}20` }}
                                >
                                  <CheckCircle 
                                    size={14} 
                                    style={{ color: job.color }} 
                                    className="fill-current"
                                  />
                                </div>
                                <span className="text-gray-700 leading-relaxed">
                                  {t(task)}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Footer with decorative elements */}
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 px-8 py-4 border-t border-gray-100">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Calendar size={14} style={{ color: job.color }} />
                        <span>{job.period}</span>
                      </div>
                      <div className="flex space-x-2">
                        {['💼', '🎯', '⭐'].map((emoji, emojiIndex) => (
                          <motion.span
                            key={emojiIndex}
                            className="text-lg"
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ 
                              duration: 2, 
                              repeat: Infinity, 
                              delay: emojiIndex * 0.5 + index * 0.2 
                            }}
                          >
                            {emoji}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

