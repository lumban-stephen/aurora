import BackButton from '@/components/BackButton';
import { Gallery4 } from '@/components/ui/gallery4';
import type { Gallery4Item } from '@/components/ui/gallery4';

const Projects = () => {
  const projectItems: Gallery4Item[] = [
    {
      id: "ada",
      title: "ADA: Agentic Data Analyst",
      description:
        "An intelligent data analysis agent that automates data exploration, visualization, and insights generation using advanced AI techniques.",
      href: "#",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: "rag-chatbot",
      title: "RAG Website Chatbot",
      description:
        "A retrieval-augmented generation chatbot that provides intelligent responses based on website content and documentation.",
      href: "#",
      image:
        "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: "business-crawler",
      title: "The Business Crawler",
      description:
        "An automated web crawler that extracts and analyzes business data from multiple sources for competitive intelligence.",
      href: "#",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: "git-precommit",
      title: "Git Precommit Checker",
      description:
        "A comprehensive pre-commit hook tool that ensures code quality, runs tests, and validates formatting before commits.",
      href: "#",
      image:
        "https://images.unsplash.com/photo-1556075798-4825dfaaf498?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: "social-media-poster",
      title: "Social Media Poster Workflow",
      description:
        "An automated workflow system for scheduling and posting content across multiple social media platforms with analytics.",
      href: "#",
      image:
        "https://images.unsplash.com/photo-1611162617474-5b21e879e113?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <BackButton />
      <Gallery4
        title="Projects"
        description="Explore my portfolio of web development projects showcasing modern technologies and creative solutions. From e-commerce platforms to analytics dashboards."
        items={projectItems}
      />
    </div>
  );
};

export default Projects;
