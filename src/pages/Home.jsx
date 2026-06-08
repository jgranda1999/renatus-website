import HeroSection from '../components/HeroSection';
import FocusAreas from '../components/FocusAreas';
import FeaturedPrograms from '../components/FeaturedPrograms';
import ImpactStats from '../components/ImpactStats';
import CallToAction from '../components/CallToAction';

const Home = () => {
  return (
    <div className="home">
      <HeroSection />
      <FocusAreas />
      <FeaturedPrograms />
      <ImpactStats />
      <CallToAction />
    </div>
  );
};

export default Home;
