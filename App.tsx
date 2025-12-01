import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import Podcast from './components/Podcast';
import Promo from './components/Promo';
import Blog from './components/Blog';
import Footer from './components/Footer';
import FloatingButton from './components/FloatingButton';

function App() {
  return (
    <div className="min-h-screen bg-white text-lbe-brown font-sans selection:bg-lbe-gold selection:text-white">
      <Header />
      <main>
        <Hero />
        <Products />
        <Podcast />
        <Promo />
        <Blog />
      </main>
      <Footer />
      <FloatingButton />
    </div>
  );
}

export default App;