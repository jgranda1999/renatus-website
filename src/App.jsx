import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Programs from './pages/Programs';
import OurStory from './pages/OurStory';
import Mission from './pages/Mission';
import Leadership from './pages/Leadership';
import GetInvolved from './pages/GetInvolved';
import Contact from './pages/Contact';

function AppContent() {
  const location = useLocation();
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Scroll to top on every route change
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Trigger page animation
    setIsAnimating(true);
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 500); // Match animation duration

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="App">
      <Header />
      <main className={isAnimating ? 'page-transition' : ''}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/our-team" element={<Leadership />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

  return (
    <Router basename={basename || undefined}>
      <AppContent />
    </Router>
  );
}

export default App;