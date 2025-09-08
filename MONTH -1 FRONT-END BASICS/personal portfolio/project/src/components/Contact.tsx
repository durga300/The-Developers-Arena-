import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const socialLinks = [
    { id: 'github', icon: <Github />, url: 'https://github.com/durga300' },
    { id: 'linkedin', icon: <Linkedin />, url: 'https://www.linkedin.com/in/durga-prasad-48a943315' },
    { id: 'mail', icon: <Mail />, url: 'mailto:durga32539@gmail.com' },
    { id: 'twitter', icon: <Twitter />, url: '#' },
  ];

  return (
    <section 
      id="contact" 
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
            Get In Touch
            <motion.span 
              className="absolute left-0 right-0 bottom-0 h-1 bg-secondary-500"
              initial={{ width: 0, x: '50%', translateX: '-50%' }}
              animate={inView ? { width: '50%', x: '50%', translateX: '-50%' } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Interested in working together? Feel free to reach out!
          </p>
        </motion.div>

        <motion.div 
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="bg-white dark:bg-primary-900/30 rounded-2xl shadow-xl overflow-hidden p-8 text-center">
            <motion.h3 
              className="text-2xl font-bold mb-6 text-primary-800 dark:text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Connect With Me
            </motion.h3>
            
            <motion.div 
              className="flex justify-center space-x-6 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-secondary-100 dark:bg-secondary-900/50 flex items-center justify-center text-secondary-600 dark:text-secondary-400 hover:bg-secondary-500 dark:hover:bg-secondary-700 hover:text-white transition-all duration-300"
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)" 
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </motion.div>
            
            <motion.p 
              className="text-gray-600 dark:text-gray-300 mb-4"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              I'm currently available for freelance work and job opportunities.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1 }}
            >
              <motion.a 
                href="mailto:durga32539@gmail.com"
                className="inline-block px-8 py-3 bg-secondary-600 text-white font-medium rounded-full hover:bg-secondary-700 transition-colors duration-300 shadow-md hover:shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Me a Message
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;