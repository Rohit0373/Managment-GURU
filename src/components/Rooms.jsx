import React from 'react';
import room1 from '../assets/room1.jpg';
import room2 from '../assets/room2.jpg';
import room3 from '../assets/room3.jpg';

const Rooms = () => {
  const roomsDocs = [
    {
      title: 'Deluxe Room',
      description: 'Spacious, bright and elegantly furnished, our Deluxe Rooms are designed for a peaceful stay with family or colleagues.',
      features: 'Queen/King‑size bed, AC, LED TV, wardrobe, attached modern bathroom, 24‑hr hot water.',
      image: room1
    },
    {
      title: 'Deluxe Room with Sofa',
      description: 'Ideal for longer stays, this layout adds a comfortable sofa seating area with extra space to relax or host visitors.',
      features: 'Sofa seating, large windows, AC, Wi‑Fi, TV, daily housekeeping.',
      image: room2
    },
    {
      title: 'Premium Deluxe Room',
      description: 'Our largest room category offers extra floor space and a cosy ambiance perfectly suited for families or small groups.',
      features: 'Spacious layout, premium bedding, seating area, AC, TV, Wi‑Fi, complimentary water.',
      image: room3
    }
  ];

  return (
    <section id="rooms" className="py-20 px-4 bg-slate-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-primary mb-12 relative pb-4 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-16 before:h-1 before:bg-primary before:rounded-full">
          Deluxe Rooms
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roomsDocs.map((room, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2">{room.title}</h3>
                <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                  {room.description}
                </p>
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-sm text-slate-500">
                    <strong className="text-slate-700">Features:</strong> {room.features}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
