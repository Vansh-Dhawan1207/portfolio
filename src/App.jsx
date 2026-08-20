import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Super60 from './components/Super60';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import SoftwareThinking from './components/SoftwareThinking';
import DesignCreative from './components/DesignCreative';
import Goals from './components/Goals';
import GithubSection from './components/GithubSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-slate-100 selection:bg-blue-600/20 selection:text-blue-100">
      {/* Sticky Header */}
      <Navbar />

      {/* Main Sections */}
      <main id="main-content">
        <Hero />
        <About />
        <Super60 />
        <Education />
        <Skills />
        <Projects />
        <SoftwareThinking />
        <DesignCreative />
        <Goals />
        <GithubSection />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
