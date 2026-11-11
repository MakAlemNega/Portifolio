import Hero from '../components/Hero';
import Skills from '../components/Skills';
import FeaturedProjects from '../components/FeaturedProjects';
import AboutPreview from '../components/AboutPreview';
import CTA from '../components/CTA';

function Home() {
  return (
    <div>
      <Hero />
      <Skills />
      <FeaturedProjects />
      <AboutPreview />
      <CTA />
    </div>
  );
}

export default Home;