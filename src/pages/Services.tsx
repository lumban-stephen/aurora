import { motion } from 'framer-motion';
import BackButton from '@/components/BackButton';

const Services = () => {
  const services = [
    {
      title: 'AI & Automation Engineering',
      description: 'Experienced in building agentic workflows, intelligent automation pipelines, and AI-integrated systems using n8n and Python.',
    },
    {
      title: 'Workflow Design',
      description: 'Skilled in dynamic looping, conditional logic, structured context management, and multi-step automation using APIs.',
    },
    {
      title: 'Backend Development',
      description: 'Strong in designing modular, service-based architectures, creating robust systems.',
    },
    {
      title: 'AI Integration',
      description: 'Hands-on experience with AI integration.',
    },
    {
      title: 'Computer Vision',
      description: 'Practical implementation of YOLOv8 for object detection, image cropping, and analysis.',
    },
    {
      title: 'Dev & Deployment Tools',
      description: 'Proficient with Docker, Poetry, version control, and serverless integrations like presigned URL uploads.',
    },
    {
      title: 'Data Pipelines',
      description: 'Experience managing structured data from uploads to validation, enrichment, and final storage.',
    },
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <BackButton />
      <div className="container mx-auto px-4 py-20 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-12 text-center text-foreground">
            Services
          </h1>
          <div className="space-y-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-secondary/50 p-6 rounded-lg shadow-lg"
              >
                <h2 className="text-2xl font-bold font-playfair text-primary mb-2">{service.title}</h2>
                <p className="text-muted-foreground">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;