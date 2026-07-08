import React from 'react';
import Cards from '../components/ui/cards';
import { CITY_EVENTS } from '../dataset/eventsdata';

const Events = ({ selectedCity }) => {
  const activeCityEvents = CITY_EVENTS?.[selectedCity?.toLowerCase()?.trim()] || [];

  return (
    /* 🛠️ STEP 1: Adjusted padding layout spacing constraints so margins contract on cell phones */
    <div className="py-6 md:py-8 text-black w-full min-h-screen bg-white px-4 md:px-6">
      
      {/* 🛠️ STEP 2: Responsive Heading Scale size so it doesn't wrap awkwardly on small devices */}
      <h1 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 capitalize">
        Events in {selectedCity || "Mumbai"}
      </h1>
      
      {/* 🛠️ STEP 3: THE MOBILE-FIT FLUID CARD GRID MATRIX */}
      {/* grid-cols-2 aligns card pairs cleanly side-by-side on phone screens */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 justify-items-center w-full">
        {activeCityEvents.length > 0 ? (
          activeCityEvents.map((event) => (
            <Cards 
              key={event.id || Math.random()} 
              id={event.id}
              title={event.title || event.name}
              image={event.image || event.poster || event.img} 
              rating={event.rating}
              year={event.category || event.year || event.type || "Special Event"} 
            />
          ))
        ) : (
          /* Production-ready empty state guiding user behavior */
          <div className="col-span-full text-center py-12 md:py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 w-full max-w-xl mx-auto px-4">
            <p className="text-gray-500 font-medium text-base md:text-lg">
              No upcoming events scheduled for <span className="text-purple-700 font-mono font-bold">"{selectedCity || "Mumbai"}"</span>
            </p>
            <p className="text-gray-400 text-xs md:text-sm mt-2 max-w-md mx-auto leading-relaxed">
              Try switching your location dropdown selector or check back later to see what's trending nearby!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;