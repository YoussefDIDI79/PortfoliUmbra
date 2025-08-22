import { motion } from 'framer-motion';
import { GraduationCap, Award, School, Users } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { portfolioData } from '@/data/portfolio';

export default function Education() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gradient mb-4" data-testid="education-title">
            {t('education.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Education */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-6 text-gray-800" data-testid="academic-education-title">
              {t('education.academic')}
            </h3>
            <div className="space-y-6">
              {portfolioData.education.map((edu, index) => (
                <motion.div
                  key={index}
                  className="glass-effect p-6 rounded-xl hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  data-testid={`education-item-${index}`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${edu.gradient} rounded-lg flex items-center justify-center`}>
                      <GraduationCap className="text-white" size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-800">{t(edu.title)}</h4>
                      <p className={`${edu.colorClass} font-medium`}>{edu.institution}</p>
                      <p className="text-gray-600">{edu.period}</p>
                      {edu.mention && (
                        <p className="text-green-600 font-semibold">{t(edu.mention)}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-6 text-gray-800" data-testid="certifications-title">
              {t('education.certifications')}
            </h3>
            <div className="space-y-4">
              {portfolioData.certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  className="glass-effect p-4 rounded-lg hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.02, x: 5 }}
                  data-testid={`certification-item-${index}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${cert.bgColor} rounded-full flex items-center justify-center`}>
                      {cert.icon === 'network' && <Award className="text-white text-xs" />}
                      {cert.icon === 'code' && <GraduationCap className="text-white text-xs" />}
                      {cert.icon === 'school' && <School className="text-white text-xs" />}
                      {cert.icon === 'volunteer' && <Users className="text-white text-xs" />}
                    </div>
                    <span className="font-medium text-gray-800">{t(cert.name)}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
