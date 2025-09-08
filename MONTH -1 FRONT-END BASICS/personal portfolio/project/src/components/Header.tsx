import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Header = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const backgroundVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1,
      transition: {
        duration: 1.5,
        ease: "easeOut"
      }
    }
  };

  const textVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.header 
      initial="initial"
      animate="animate"
      className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-primary-800 via-secondary-600 to-accent-500 text-white overflow-hidden"
    >
      <motion.div 
        variants={backgroundVariants}
        className="absolute inset-0 bg-gradient-to-r from-primary-900/70 to-secondary-700/70 backdrop-blur-sm z-10" 
      />
      
      {/* Animated background elements */}
      <motion.div 
        className="absolute top-20 left-10 w-64 h-64 rounded-full bg-white/10 blur-xl z-0"
        animate={{ 
          y: [0, 30, 0],
          x: [0, 15, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          repeatType: "reverse" 
        }}
      />
      
      <motion.div 
        className="absolute bottom-10 right-20 w-80 h-80 rounded-full bg-white/5 blur-xl z-0"
        animate={{ 
          y: [0, -40, 0],
          x: [0, -20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity,
          repeatType: "reverse" 
        }}
      />

      <div className="container mx-auto px-4 z-20">
        <motion.div 
          className="text-center max-w-3xl mx-auto"
          variants={{
            initial: { opacity: 0 },
            animate: { 
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >
          <motion.h1 
            variants={textVariants}
            className="text-6xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80"
          >
            Durga Prasad
          </motion.h1>
          
          <motion.p 
            variants={textVariants}
            className="text-xl md:text-2xl mb-8 text-white/90 font-light tracking-wide"
          >
            Web Designer & Developer
          </motion.p>
          
          <motion.button
            onClick={() => scrollToSection('projects')}
            className="px-8 py-3 rounded-full bg-white text-primary-800 font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/50"
            variants={textVariants}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
          </motion.button>
        </motion.div>
      </div>
      
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.5, 
          delay: 1.5,
        }}
        whileHover={{ scale: 1.1 }}
        onClick={() => scrollToSection('about')}
      >
        <motion.div
          animate={{ 
            y: [0, 10, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity,
            repeatType: "loop" 
          }}
        >
          <ArrowDown className="w-10 h-10 text-white/80" />
        </motion.div>
      </motion.div>

      {/* Decorative elements */}
      <motion.div 
        className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/10 to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/20 to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
    </motion.header>
  );
};

export default Header;