import { motion } from 'framer-motion';
import BackButton from '@/components/BackButton';

const About = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      <BackButton />
      <div className="container mx-auto px-4 py-20 max-w-4xl relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6 text-foreground">
            About Me
          </h1>
          <div className="flex justify-center mb-8">
            <img src="https://www.worldanimalprotection.us/cdn-cgi/image/width=800,format=auto,fit=cover/siteassets/images/wildlife/wolves/gettyimages-1494627519-wolf.png" alt="placeholder" className="rounded-full" />
          </div>
          <div className="prose prose-lg mx-auto text-muted-foreground font-playfair">
            <p className="text-xl leading-relaxed">
              I'm{' '}
              <span
                className="font-bold text-foreground cursor-pointer hover:text-primary transition-colors"
              >
                Stephen
              </span>
              {' '}— a builder at heart who thrives at the intersection of technology, creativity, and efficiency. Over the years, I've worked across different domains, from{' '}
              <span
                className="font-bold text-foreground cursor-pointer hover:text-primary transition-colors"
              >
                AI-powered automation
              </span>
              {' '}and web app development to design tools and workflow systems. I love creating products that make complex things simple: from intelligent image processing pipelines to smooth onboarding assistants and SEO deep-dive audits. My approach is always hands-on, practical, and results-driven — I don't just explore ideas; I ship them.
            </p>
            <p className="text-xl leading-relaxed mt-6">
              Beyond the code, I'm an adventurer who enjoys climbing{' '}
              <span
                className="font-bold text-foreground cursor-pointer hover:text-primary transition-colors"
              >
                mountains
              </span>
              {' '}and exploring new challenges, whether in nature or in tech. 
                I believe in building systems that empower people — tools that work smart, scale fast, and feel intuitive. 
                If it involves innovation, problem-solving, or turning ambitious ideas into reality, I'm all in.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
