import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section 
      id="about" 
      ref={ref}
      className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-dark dark:to-dark/90"
    >
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 
            className="text-4xl font-bold mb-4 text-primary-800 dark:text-white relative inline-block"
            variants={itemVariants}
          >
            About Me
            <motion.span 
              className="absolute left-0 right-0 bottom-0 h-1 bg-gradient-to-r from-secondary-500 to-accent-500"
              initial={{ width: 0, left: '50%' }}
              animate={inView ? { width: '100%', left: '0%' } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            />
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Get to know who I am and what drives my passion for web development
          </motion.p>
        </motion.div>

        <motion.div 
          className="flex flex-col lg:flex-row gap-10 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div 
            className="w-full lg:w-1/3 flex justify-center"
            variants={itemVariants}
          >
            <motion.div 
              className="relative w-64 h-64 md:w-80 md:h-80"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="absolute inset-0 rounded-full bg-gradient-to-r from-secondary-500 to-accent-500 transform rotate-6 blur-lg"
                animate={{ 
                  rotate: [6, -6, 6],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 8, 
                  repeat: Infinity,
                  repeatType: "reverse" 
                }}
              />
              <motion.img 
                src="https://sigmawire.net/i/03/gn1qz0.jpg" 
                alt="Durga Prasad" 
                className="absolute inset-2 rounded-full object-cover border-4 border-white dark:border-dark shadow-2xl"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          </motion.div>

          <motion.div 
            className="w-full lg:w-2/3 text-center lg:text-left space-y-6"
            variants={containerVariants}
          >
            <motion.p 
              className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
              variants={itemVariants}
            >
              I'm a passionate web designer with 6 months of experience building web applications. 
              I specialize in creating intuitive and efficient solutions for complex problems, 
              with a focus on user experience and clean code.
            </motion.p>
            
            <motion.p 
              className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
              variants={itemVariants}
            >
              My journey in tech began with a curiosity about how websites work, 
              which quickly evolved into a passion for creating digital experiences 
              that are both functional and beautiful.
            </motion.p>
            
            <motion.p 
              className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
              variants={itemVariants}
            >
              When I'm not coding, you can find me contributing to open source projects 
              or writing technical blog posts about web development and 
              software engineering best practices. I'm constantly learning new 
              technologies and techniques to stay at the forefront of this rapidly 
              evolving field.
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;