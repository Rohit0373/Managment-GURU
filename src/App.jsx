import React from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import About from './components/About';
import Rooms from './components/Rooms';
import Restaurant from './components/Restaurant';
import Gallery from './components/Gallery';
import Offers from './components/Offers';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-primary/20 selection:text-primary">
      <Header />
      <Navbar />
      <main>
        <About />
        <Rooms />
        <Restaurant />
        <Gallery />
        <Offers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
