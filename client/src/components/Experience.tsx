import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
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
    <section id="experience" className="py-20 bg-white">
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

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
          
          <motion.div
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {portfolioData.experience.map((job, index) => (
              <motion.div
                key={index}
                className={`relative flex items-center justify-between ${
                  index % 2 === 0 ? '' : 'flex-row-reverse'
                }`}
                variants={itemVariants}
                data-testid={`experience-item-${index}`}
              >
                <div className="w-5/12">
                  {index % 2 === 0 ? (
                    <img 
                      src={job.image} 
                      alt={`${job.title} workspace`} 
                      className="rounded-xl shadow-lg hover:shadow-xl transition-all duration-300" 
                    />
                  ) : (
                    <div className="glass-effect p-6 rounded-xl hover:shadow-xl transition-all duration-300">
                      <ExperienceContent job={job} t={t} />
                    </div>
                  )}
                </div>
                
                <motion.div
                  className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full border-4 border-white shadow-lg"
                  style={{ backgroundColor: job.color }}
                  whileHover={{ scale: 1.2 }}
                  data-testid={`experience-marker-${index}`}
                ></motion.div>
                
                <div className="w-5/12">
                  {index % 2 === 0 ? (
                    <div className="glass-effect p-6 rounded-xl hover:shadow-xl transition-all duration-300">
                      <ExperienceContent job={job} t={t} />
                    </div>
                  ) : (
                    <img 
                      src={job.image} 
                      alt={`${job.title} workspace`} 
                      className="rounded-xl shadow-lg hover:shadow-xl transition-all duration-300" 
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ExperienceContent({ job, t }: { job: any; t: (key: string) => string }) {
  return (
    <>
      <div className="text-sm font-semibold mb-2" style={{ color: job.color }}>
        {job.period}
      </div>
      <h3 className="text-xl font-bold mb-2">{t(job.title)}</h3>
      <p className="text-gray-600 mb-3">{t(job.location)}</p>
      <ul className="text-sm text-gray-700 space-y-1">
        {job.tasks.map((task: string, taskIndex: number) => (
          <li key={taskIndex} className="flex items-start">
            <CheckCircle className="text-current mt-1 mr-2 flex-shrink-0" size={16} style={{ color: job.color }} />
            <span>{t(task)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
