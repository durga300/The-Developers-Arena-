import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../data/skills';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section 
      id="skills" 
      ref={ref} 
      className="py-20 bg-gray-50 dark:bg-dark/80"
    >
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4 text-primary-800 dark:text-white relative inline-block">
            Skills
            <motion.span 
              className="absolute left-0 right-0 bottom-0 h-1 bg-secondary-500"
              initial={{ width: 0, x: '50%', translateX: '-50%' }}
              animate={inView ? { width: '50%', x: '50%', translateX: '-50%' } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.id}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)"
              }}
              className="bg-white dark:bg-primary-900/40 rounded-xl shadow-md overflow-hidden transform transition-all duration-300"
            >
              <motion.div 
                className="p-6 text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="relative mb-6 mx-auto w-16 h-16 flex items-center justify-center">
                  <motion.div 
                    className="absolute inset-0 rounded-full bg-secondary-500/20 dark:bg-secondary-500/10"
                    animate={{ 
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity,
                      repeatType: "reverse",
                      delay: index * 0.2
                    }}
                  />
                  <i className={`fab fa-${skill.icon} text-4xl text-secondary-600 dark:text-secondary-500`}></i>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-primary-800 dark:text-white">
                  {skill.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {skill.description}
                </p>

                <motion.div 
                  className="w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full mt-4 overflow-hidden"
                >
                  <motion.div 
                    className="h-full bg-secondary-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={inView ? { width: '75%' } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;