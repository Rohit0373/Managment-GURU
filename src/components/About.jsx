import React from 'react';
import lobbyImg from '../assets/lobby.png';

const About = () => {
  const features = [
    'Free Wi‑Fi',
    'Free Breakfast',
    'Parking Available',
    '24/7 Room Service',
    'Pure Veg',
  ];

  return (
    <section id="about" className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-primary mb-12 relative pb-4 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-16 before:h-1 before:bg-primary before:rounded-full">
        About Hotel Gurukrupa
      </h2>
      
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <p className="text-slate-600 text-lg leading-relaxed">
            HOTEL GURUKRUPA SWEETS AND RESTAURANT offers comfortable deluxe rooms, pure vegetarian dining, and a welcoming ambiance in the heart of Burhanpur.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Located directly opposite Tapti Mill, our property is carefully designed for families, business travellers, and pilgrims who value cleanliness, modern convenience, and authentic taste.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Guests enjoy complimentary Wi‑Fi, delicious free breakfast, ample secure parking, and prompt room service, making every stay entirely relaxed and worry‑free.
          </p>
          
          <div className="flex flex-wrap gap-2 pt-4">
            {features.map((feature) => (
              <span 
                key={feature}
                className="bg-white text-primary border border-pink-100 px-4 py-1.5 rounded-full text-sm font-medium shadow-sm"
              >
                ✓ {feature}
              </span>
            ))}
          </div>
        </div>
        
        <div className="relative">
          <img
            src={lobbyImg}
            alt="Hotel lobby and entrance"
            className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3] transform hover:scale-[1.02] transition-transform duration-500"
          />
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg hidden lg:block">
            <p className="text-primary font-bold text-2xl">100%</p>
            <p className="text-slate-500 text-sm">Pure Vegetarian</p>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
        <InfoCard 
          title="Check‑in / Check‑out"
          items={['Check‑in: 11:00 AM', 'Check‑out: 10:00 AM']}
        />
        <InfoCard 
          title="Policies"
          items={['Flexible cancellation', 'Children welcome', 'No pets allowed']}
        />
        <InfoCard 
          title="Payments"
          items={['Credit / Debit Cards', 'UPI & Wallets', 'Cash']}
        />
        <InfoCard 
          title="Find Us"
        >
          <p className="text-sm text-slate-500 mb-2">
            <a href="https://maps.app.goo.gl/uhVbHqR26pv351nF7" target="_blank" rel="noopener" className="text-primary hover:underline font-medium">
              View on Google Maps →
            </a>
          </p>
          <p className="text-sm text-slate-500">
            Phone: <a href="tel:+917694040728" className="text-primary hover:underline font-medium">+91 76940 40728</a>
          </p>
        </InfoCard>
      </div>
    </section>
  );
};

const InfoCard = ({ title, items, children }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-primary hover:shadow-md transition-shadow">
    <h4 className="font-bold text-slate-800 mb-3">{title}</h4>
    {items && items.map((item) => (
      <p key={item} className="text-sm text-slate-500 mb-1">{item}</p>
    ))}
    {children}
  </div>
);

export default About;
