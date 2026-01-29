import { useEffect } from 'react';
import Hero from '../Sections/Hero';
import Services from '../Sections/Services';
import Activities from '../Sections/Activities';
import Career from '../Sections/Career';
import Contact from '../Sections/Contact';
import Footer from '../Layout/Footer';

const Home = () => {
  useEffect(() => {
    // Smooth scroll for anchor links
    const handleAnchorClick = (e) => {
      if (e.target.tagName === 'A' && e.target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const id = e.target.getAttribute('href').substring(1);
        const element = document.getElementById(id);
        if (element) {
          const offset = 80; // Navbar height
          const elementPosition = element.offsetTop - offset;
          window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <>
      <Hero />
      <Services />
      <Activities />
      <Career />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;