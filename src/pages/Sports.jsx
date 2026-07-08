import React from 'react';
import Cards from '../components/ui/cards';
import { SPORTS_EVENTS } from '../dataset/sportevents';

const Sports = ({ selectedCity }) => {
  const currentCityKey = selectedCity ? selectedCity.toLowerCase().trim() : 'mumbai';
  const activeCitySports = SPORTS_EVENTS?.[currentCityKey] || [];

  return (
    <div className="py-8 text-black w-full min-h-screen bg-white px-6">
      <h1 className="text-2xl font-bold mb-6 capitalize">
        Sports in {selectedCity}
      </h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
        {activeCitySports && activeCitySports.length > 0 ? (
          activeCitySports.map((sport) => (
            <Cards 
              key={sport.id || Math.random()} 
              id={sport.id}
              title={sport.title || sport.name}
              image={sport.image || sport.poster || sport.img} 
              rating={sport.rating}
              year={sport.category || sport.venue || sport.type} // Shows sport type/venue below title
            />
          ))
        ) : (
          <div className="col-span-full text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 w-full max-w-xl mx-auto">
            <p className="text-gray-500 font-medium text-lg">
              No sporting events found for <span className="text-purple-700 font-mono font-bold">"{currentCityKey}"</span>
            </p>
            <p className="text-gray-400 text-sm mt-1">
              Try selecting another city from the navbar dropdown!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sports;