import { motion } from 'framer-motion';
import { Code, Server, Brain, Globe } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { portfolioData } from '@/data/portfolio';

export default function Skills() {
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

  const skillIcons = {
    programming: Code,
    systems: Server,
    ai: Brain,
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gradient mb-4" data-testid="skills-title">
            {t('skills.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {portfolioData.skillCategories.map((category, categoryIndex) => {
            const IconComponent = skillIcons[category.icon as keyof typeof skillIcons];
            
            return (
              <motion.div
                key={category.title}
                className="glass-effect p-8 rounded-2xl"
                variants={itemVariants}
                data-testid={`skill-category-${categoryIndex}`}
              >
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${category.gradient} rounded-full mx-auto flex items-center justify-center mb-4`}>
                    <IconComponent className="text-white text-2xl" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{t(category.title)}</h3>
                </div>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      skill={skill}
                      categoryIndex={categoryIndex}
                      skillIndex={skillIndex}
                      gradient={category.gradient}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Languages Section */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8" data-testid="languages-title">
            {t('skills.languages')}
          </h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {portfolioData.languages.map((lang, index) => (
              <motion.div
                key={lang.name}
                className="text-center glass-effect p-6 rounded-xl"
                whileHover={{ scale: 1.05 }}
                data-testid={`language-${index}`}
              >
                <div className={`w-12 h-12 ${lang.bgColor} rounded-full mx-auto flex items-center justify-center mb-4`}>
                  <Globe className="text-white" />
                </div>
                <h4 className="font-bold text-gray-800">{t(lang.name)}</h4>
                <p className="text-gray-600">{t(lang.level)}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SkillBar({ skill, categoryIndex, skillIndex, gradient }: { 
  skill: any; 
  categoryIndex: number; 
  skillIndex: number; 
  gradient: string; 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: skillIndex * 0.1 }}
      viewport={{ once: true }}
      data-testid={`skill-bar-${categoryIndex}-${skillIndex}`}
    >
      <div className="flex justify-between mb-2">
        <span className="font-medium text-gray-700">{skill.name}</span>
        <span className="font-semibold" style={{ 
          color: gradient.includes('blue') ? '#3B82F6' : 
                 gradient.includes('purple') ? '#8B5CF6' : '#06B6D4' 
        }}>
          {skill.level}%
        </span>
      </div>
      <div className="skill-bar h-3">
        <motion.div
          className="skill-progress"
          style={{ 
            background: `linear-gradient(90deg, ${
              gradient.includes('blue') ? '#3B82F6, #8B5CF6' :
              gradient.includes('purple') ? '#8B5CF6, #3B82F6' : '#06B6D4, #8B5CF6'
            })`
          }}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          transition={{ duration: 1.5, delay: 0.5 }}
          viewport={{ once: true }}
        />
      </div>
    </motion.div>
  );
}
