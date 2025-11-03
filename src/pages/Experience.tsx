import { motion } from 'framer-motion';
import BackButton from '@/components/BackButton';

const Experience = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager',
      text: 'Anwar is an exceptional developer who consistently delivers high-quality work. His attention to detail and problem-solving skills are outstanding.',
    },
    {
      name: 'Michael Chen',
      role: 'Lead Developer',
      text: 'Working with Anwar has been a pleasure. He brings creativity and technical excellence to every project.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'UX Designer',
      text: 'Anwar has an excellent eye for design and always implements features with the user experience in mind.',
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
            Experience & Testimonials
          </h1>
          <div className="space-y-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border font-playfair"
              >
                <p className="text-lg text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Experience;
