
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Background from './components/Background';
import Services from './components/Services';
import Timeline from './components/Timeline';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import ExpectedEffects from './components/ExpectedEffects';
import ContactForm from './components/ContactForm';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>
        <Hero />
        <Background />
        <Services />
        <ExpectedEffects />
        <Timeline />
        <Pricing />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;
