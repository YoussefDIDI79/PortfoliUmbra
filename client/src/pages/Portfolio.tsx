import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Services from '@/components/Services';
import Statistics from '@/components/Statistics';
import Testimonials from '@/components/Testimonials';
import Education from '@/components/Education';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import ProfileCard from '@/components/ProfileCard';
import Footer from '@/components/Footer';

export default function Portfolio() {
  useEffect(() => {
    // Smooth scrolling for anchor links
    const handleAnchorClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.hash) {
        e.preventDefault();
        const element = document.querySelector(target.hash);
        element?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      {/* Floating Background Shapes */}
      <div className="floating-shapes">
        <div className="shape w-32 h-32 bg-blue-500/10 rounded-full"></div>
        <div className="shape w-24 h-24 bg-purple-500/10 rounded-full"></div>
        <div className="shape w-20 h-20 bg-cyan-500/10 rounded-full"></div>
      </div>

      <Navigation />
      <Hero />
      <Statistics />
      <About />
      <Experience />
      <Projects />
      <Services />
      <Testimonials />
      <Education />
      <Skills />
      <Contact />
      <ProfileCard />
      <Footer />
    </div>
  );
}
