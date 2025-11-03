import { motion } from 'framer-motion';
import BackButton from '@/components/BackButton';

const Blog = () => {
  const posts = [
    {
      title: 'Building Modern Web Applications',
      date: 'Oct 15, 2025',
      excerpt: 'Exploring the latest trends and best practices in modern web development...',
    },
    {
      title: 'The Power of TypeScript',
      date: 'Oct 10, 2025',
      excerpt: 'Why TypeScript has become an essential tool for JavaScript developers...',
    },
    {
      title: 'Designing Beautiful UIs',
      date: 'Oct 5, 2025',
      excerpt: 'Tips and techniques for creating stunning user interfaces that users love...',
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
            Blog & Thoughts
          </h1>
          <div className="space-y-8">
            {posts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow cursor-pointer font-playfair"
              >
                <h3 className="text-2xl font-bold mb-2 text-foreground">{post.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{post.date}</p>
                <p className="text-muted-foreground">{post.excerpt}</p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Blog;
