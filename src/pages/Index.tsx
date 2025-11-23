import InteractiveBentoGallery from '@/components/ui/interactive-bento-gallery';
import { Helmet } from 'react-helmet-async';
import { AuroraBackground } from '@/components/ui/aurora-background';
import { ThemeToggle } from '@/components/ThemeToggle';

const Index = () => {
  const bentoItems = [
    {
      id: 1,
      title: "About Me",
      span: "col-span-2 row-span-1 md:col-span-2 md:row-span-2",
      route: "/about",
    },
    {
      id: 2,
      title: "Services",
      span: "col-span-1 row-span-2 md:col-span-1 md:row-span-3",
      route: "/services",
    },
    {
      id: 3,
      title: "Case Studies",
      span: "col-span-1 row-span-1 md:col-span-2 md:row-span-1",
      route: "/projects",
    },
    {
      id: 4,
      title: "Resume",
      span: "col-span-2 row-span-2 md:col-span-3 md:row-span-2",
      route: "/resume",
    },
    {
      id: 5,
      title: "Contact",
      span: "col-span-2 row-span-1 md:col-span-1 md:row-span-1",
      route: "/contact",
    },
  ];

  return (
    <AuroraBackground>
      <Helmet>
        <title>Stephen | Portfolio</title>
        <meta name="description" content="Portfolio of Stephen - AI Integration, Workflow Automation, and App Development." />
      </Helmet>
      <ThemeToggle />
      <InteractiveBentoGallery
        bentoItems={bentoItems}
        title="Hi! I'm Stephen"
        subtitle="AI Integration | Workflow Automation | App Development"
      />
    </AuroraBackground>
  );
};

export default Index;
