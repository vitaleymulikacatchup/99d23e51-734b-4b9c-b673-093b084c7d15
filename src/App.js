import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Roadmap from './components/Roadmap';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white">
      <Header />
      <Hero />
      <Features />
      <Roadmap />
      <Footer />
    </div>
  );
}

export default App;