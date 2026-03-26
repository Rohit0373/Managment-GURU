import React from 'react';
import food1 from '../assets/food1.jpg';

const Restaurant = () => {
  return (
    <section id="restaurant" className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-primary mb-12 relative pb-4 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-16 before:h-1 before:bg-primary before:rounded-full">
        Restaurant & Dining
      </h2>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 space-y-6">
          <p className="text-slate-600 text-lg leading-relaxed">
            The in‑house pure vegetarian restaurant at HOTEL GURUKRUPA serves a wide variety of North Indian, South Indian, and fast‑food favourites prepared with fresh ingredients daily.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Enjoy comfortable seating, friendly service, and a family‑friendly atmosphere, complete with an attached sweets counter offering traditional mithai and namkeen.
          </p>

          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-slate-800 mb-3 border-l-4 border-primary pl-3">Service Timings</h3>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>Breakfast: 9:00 AM onwards</li>
                <li>Lunch: 1:00 PM onwards</li>
                <li>Dinner: 7:00 PM onwards</li>
                <li>In-Room Dining: 24/7</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 mb-3 border-l-4 border-primary pl-3">Signature Highlights</h3>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>Gurukripa Special Thali</li>
                <li>Cheese-loaded snacks</li>
                <li>Rich paneer gravies</li>
                <li>Refreshing Lassis & Mocktails</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="order-1 md:order-2">
          <img
            src={food1}
            alt="Restaurant interior and food"
            className="rounded-2xl shadow-xl w-full aspect-square object-cover transform hover:rotate-1 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  );
};

export default Restaurant;
