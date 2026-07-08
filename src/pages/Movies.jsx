import React from 'react';
import Cards from '../components/ui/cards'; // Double check that this path perfectly hits your cards file!

const Movies = ({ moviesData, loading, selectedCity }) => {
  // Safe check to handle the direct array payload structure from your search API snapshot
  const finalMovies = Array.isArray(moviesData) ? moviesData : [];
  const isSearching = finalMovies.length > 0;

  if (loading) {
    return (
      <div className="flex h-96 w-full flex-col items-center justify-center bg-white text-black gap-2 px-4 text-center">
        <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="text-base md:text-lg font-medium">Searching amazing movies...</div>
      </div>
    );
  }

  return (
    /* 🛠️ STEP 1: Adjust standard padding layout spacing constraints for small devices */
    <div className="py-6 md:py-8 text-black w-full min-h-screen bg-white px-4 md:px-6">
      
      {/* 🛠️ Step 2: Responsive Heading Scale size so it contracts on tiny screens */}
      <h1 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 capitalize">
        {isSearching ? "Search Results" : `Movies in ${selectedCity || "Mumbai"}`}
      </h1>
      
      {/* 🛠️ Step 3: THE MOBILE-FIT FLUID CARD GRID MATRIX */}
      {/* grid-cols-2 splits columns cleanly side-by-side on cell phones */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 justify-items-center w-full">
        {isSearching ? (
          finalMovies.map((movie) => (
            <Cards 
              key={movie.id || Math.random()} 
              id={movie.id}
              title={movie.title || movie.Title}
              image={movie.image || movie.Poster} 
              rating={movie.rating || "N/A"}
              year={movie.year || movie.type || "Now Showing"} 
            />
          ))
        ) : (
          /* Responsive adaptive empty state box layout wrapper element */
          <div className="col-span-full text-center py-12 md:py-16 bg-amber-50/50 rounded-2xl border-2 border-dashed border-amber-200 w-full max-w-xl mx-auto px-4">
            <p className="text-gray-700 font-semibold text-base md:text-lg">
              Looking for theatrical movies in <span className="text-amber-600 capitalize">"{selectedCity || "mumbai"}"</span>?
            </p>
            <p className="text-gray-500 text-xs md:text-sm mt-2 max-w-md mx-auto leading-relaxed">
              Use the main search input field at the top of the navbar to find any film, review showtimes, and book your seats instantly!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Movies;