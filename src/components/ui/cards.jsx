import React from 'react'
import { Link } from 'react-router-dom'

// Added rating to the destructured props to match your Movies.jsx layout
const Cards = ({ title, image, year, rating, id }) => {
  return (
    // Wrap the card in a Link tag pointing to the dynamic detail page path
    <Link to={`/movie/${id || 'test-id'}`} className="block transition-transform duration-200 hover:scale-[1.02]">
      <div className="">
        <div className="card bg-white h-96 w-64 rounded-3xl overflow-hidden shadow-xl">
          {image ? (
            <img
              src={image}
              alt={title}
              className="h-72 w-full object-cover "
            />
          ) : (
            <div className="flex h-64 w-full items-center justify-center bg-gray-200 text-gray-500">
              No image available
            </div>
          )}
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-900 truncate">{title}</h2>
            
            {/* Display the year or rating dynamically beneath the title */}
            {year && <p className="mt-1 text-sm text-gray-600">Year: {year}</p>}
            {rating && <p className="mt-1 text-sm text-yellow-600 font-medium">⭐ {rating}</p>}
          </div>
        </div>
      </div>
    </Link>
  )
}

export default Cards