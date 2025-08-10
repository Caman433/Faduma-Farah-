import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Partners from './components/Partners';
import Features from './components/Features';
import Stats from './components/Stats';
import Services from './components/Services';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Partners />
      <Features />
      <Stats />
      <Services />
      <Footer />
    </div>
  );
}

export default App;