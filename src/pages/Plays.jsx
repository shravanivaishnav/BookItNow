import React from 'react';
import Cards from '../components/ui/cards';
import { PLAYS_DATA } from '../dataset/playsdata';

const Plays = ({ selectedCity }) => {
  const currentCityKey = selectedCity ? selectedCity.toLowerCase().trim() : 'mumbai';
  const activeCityPlays = PLAYS_DATA?.[currentCityKey] || [];

  return (
    /* 🛠️ STEP 1: Adjusted padding scales so margins contract cleanly on mobile viewports */
    <div className="py-6 md:py-8 text-black w-full min-h-screen bg-white px-4 md:px-6">
      
      {/* 🛠️ STEP 2: Responsive Header Text size to prevent ugly wrap splits on mobile */}
      <h1 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 capitalize">
        Plays in {selectedCity || "Mumbai"}
      </h1>
      
      {/* 🛠️ STEP 3: MOBILE-FIT RESPONSIVE MATRIX GRID ENGINE */}
      {/* grid-cols-2 splits cards evenly side-by-side on cell phone views */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 justify-items-center w-full">
        {activeCityPlays && activeCityPlays.length > 0 ? (
          activeCityPlays.map((play) => (
            <Cards 
              key={play.id || Math.random()} 
              id={play.id}
              title={play.title || play.name}
              image={play.image || play.poster || play.img} 
              rating={play.rating}
              year={play.category || play.language || play.type} 
            />
          ))
        ) : (
          /* Responsive empty state layout block wrapper element */
          <div className="col-span-full text-center py-12 md:py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 w-full max-w-xl mx-auto px-4">
            <p className="text-gray-500 font-medium text-base md:text-lg">
              No plays scheduled for <span className="text-purple-700 font-mono font-bold">"{currentCityKey}"</span>
            </p>
            <p className="text-gray-400 text-xs md:text-sm mt-1">
              Try switching your location dropdown or check back later!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Plays;