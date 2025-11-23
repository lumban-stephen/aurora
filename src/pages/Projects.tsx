import BackButton from '@/components/BackButton';
import { Gallery4 } from '@/components/ui/gallery4';
import { Helmet } from 'react-helmet-async';


import { projects } from '@/data/projects';

const Projects = () => {

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Projects | Stephen</title>
        <meta name="description" content="Explore my portfolio of web development projects showcasing modern technologies and creative solutions." />
      </Helmet>
      <BackButton />
      <Gallery4
        title="Projects"
        description="Explore my portfolio of web development projects showcasing modern technologies and creative solutions. From e-commerce platforms to analytics dashboards."
        items={projects}
      />
    </div>
  );
};

export default Projects;
