import React from 'react';
import heroImg from '../assets/hero_front.jpg';

const Header = () => {
  return (
    <header id="home" className="relative h-[75vh] flex items-center justify-center text-white overflow-hidden">
      <img
        src={heroImg}
        alt="Hotel Gurukrupa exterior"
        className="absolute inset-0 w-full h-full object-cover brightness-50 scale-105"
      />
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg tracking-tight">
          HOTEL GURUKRUPA
        </h1>
        <p className="text-pink-200 text-lg md:text-xl font-medium tracking-widest mb-4 uppercase">
          Sweets & Restaurant • Shuddha Satwik Taza
        </p>
        <p className="text-sm md:text-base font-light max-w-2xl mx-auto opacity-90">
          Plot no 1 Vrindavan Colony, opposite Tapti Mill, Burhanpur, Madhya Pradesh 450331
        </p>
      </div>
    </header>
  );
};

export default Header;
