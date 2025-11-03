import { motion } from 'framer-motion';
import BackButton from '@/components/BackButton';
import { Mail, Github, Linkedin } from 'lucide-react';

const Contact = () => {
  const contacts = [
    { icon: Mail, label: 'Email', value: 'lumbanstephen@gmail.com', url: 'mailto:lumbanstephen@gmail.com' },
    { icon: Github, label: 'GitHub', value: '@lumban-stephen', url: 'https://github.com/lumban-stephen' },
    { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/lumbanstephen/', url: 'https://www.linkedin.com/in/lumbanstephen/' },
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <BackButton />
      <div className="container mx-auto px-4 py-20 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-8 text-foreground">
            Get In Touch
          </h1>
          <p className="text-xl text-muted-foreground mb-12 font-playfair">
            I'd love to hear from you! Feel free to reach out through any of these channels.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {contacts.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <motion.a
                  key={contact.label}
                  href={contact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="block p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-1 cursor-pointer font-playfair"
                >
                  <Icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold text-foreground mb-1">{contact.label}</h3>
                  <p className="text-sm text-muted-foreground">{contact.value}</p>
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
