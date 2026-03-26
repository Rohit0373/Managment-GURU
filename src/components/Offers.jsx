import React from 'react';

const Offers = () => {
  return (
    <section id="offers" className="py-12 px-4 max-w-4xl mx-auto text-center">
      <div className="bg-gradient-to-br from-pink-50 to-pink-100 border-2 border-dashed border-primary/30 rounded-3xl p-8 md:p-12 shadow-inner">
        <div className="inline-block bg-primary text-white text-xs font-bold px-3 py-1 rounded-full mb-4 animate-bounce">
          LIMITED TIME
        </div>
        <p className="text-xl md:text-2xl font-medium text-primary-hover mb-6 leading-relaxed">
          🎉 Special Offers Available! Contact the hotel directly on <br />
          <strong className="text-primary font-bold text-2xl md:text-3xl block mt-2">
            +91 76940 40728
          </strong> 
          to ask about our latest room packages, family combo meals, and festive dining offers.
        </p>
        <p className="text-slate-500 italic text-sm md:text-base border-t border-primary/10 pt-6">
          Group bookings, events, and small celebrations can be arranged with customised menus upon request.
        </p>
      </div>
    </section>
  );
};

export default Offers;
