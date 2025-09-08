import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-primary-800 dark:bg-primary-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center">
          <motion.div 
            className="mb-6 flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="font-bold text-2xl">DP</div>
          </motion.div>
          
          <motion.div 
            className="flex space-x-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <motion.a 
              href="https://github.com/durga300" 
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-secondary-400 transition-colors"
              whileHover={{ y: -3 }}
            >
              <Github size={20} />
            </motion.a>
            <motion.a 
              href="https://www.linkedin.com/in/durga-prasad-48a943315" 
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-secondary-400 transition-colors"
              whileHover={{ y: -3 }}
            >
              <Linkedin size={20} />
            </motion.a>
            <motion.a 
              href="mailto:durga32539@gmail.com" 
              className="hover:text-secondary-400 transition-colors"
              whileHover={{ y: -3 }}
            >
              <Mail size={20} />
            </motion.a>
          </motion.div>
          
          <motion.div 
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <p className="text-gray-300 dark:text-gray-400 mb-2">
              © {currentYear} Gabbita Durga Prasad. All rights reserved.
            </p>
            <p className="text-gray-400 dark:text-gray-500 text-sm">
              Designed with <span className="text-accent-500">❤️</span> by Durga Prasad
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;