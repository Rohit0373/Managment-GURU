import React from 'react';
import food1 from '../assets/food1.jpg';
import food2 from '../assets/food2.jpg';
import food3 from '../assets/food3.jpg';
import food4 from '../assets/food4.jpg';
import food5 from '../assets/food5.jpg';
import hero from '../assets/hero_front.jpg';
import frontNight from '../assets/front_night.jpg';
import interiorDecor from '../assets/interior_decor.jpg';
import lobby from '../assets/lobby.png';
import room1 from '../assets/room1.jpg';
import room2 from '../assets/room2.jpg';

const Gallery = () => {
  const images = [
    { src: hero, alt: 'Hotel Entrance' },
    { src: frontNight, alt: 'Hotel at Night' },
    { src: interiorDecor, alt: 'Interior Design' },
    { src: room1, alt: 'Premium Room' },
    { src: room2, alt: 'Deluxe Suite' },
    { src: food1, alt: 'Special Grilled Sandwich' },
    { src: food2, alt: 'Rich Paneer Curry' },
    { src: food3, alt: 'Chef Signature Dish' },
    { src: food4, alt: 'Tasty Snacks' },
    { src: food5, alt: 'Full Thali' },
    { src: lobby, alt: 'Reception Area' },
    { src: interiorDecor, alt: 'Aesthetic Decor' },
  ];

  return (
    <section id="gallery" className="py-20 px-4 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-primary mb-2">Photo Gallery</h2>
        <p className="text-slate-400 mb-12">
          Explore a glimpse of our exterior, accommodations, and popular dishes.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <div key={index} className="relative aspect-square overflow-hidden rounded-lg group cursor-zoom-in">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-medium text-sm bg-primary/80 px-4 py-1 rounded-full text-center">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
