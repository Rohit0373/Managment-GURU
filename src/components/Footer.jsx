import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4 border-t border-slate-800">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-8">
          <h3 className="text-white font-bold text-xl mb-2">HOTEL GURUKRUPA</h3>
          <p className="text-sm">SWEETS AND RESTAURANT</p>
        </div>
        
        <div className="flex justify-center gap-6 mb-8 text-sm">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#rooms" className="hover:text-primary transition-colors">Rooms</a>
          <a href="#restaurant" className="hover:text-primary transition-colors">Restaurant</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>

        <div className="pt-8 border-t border-slate-800 text-xs">
          <p>&copy; {currentYear} HOTEL GURUKRUPA SWEETS AND RESTAURANT. All rights reserved.</p>
          <p className="mt-2 text-slate-600 italic">Shuddha Satwik Taza</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
