import React, { useState } from 'react'
import image from '../../assets/image.png'
import { Search, ChevronDown, Menu } from 'lucide-react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
// Import your database file to get city array keys automatically
import { CITY_EVENTS } from '../../dataset/eventsdata';

// Accept selectedCity and setSelectedCity from App.jsx props
const Navbar = ({ setMoviesData, setLoading, selectedCity, setSelectedCity }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false); // Manages dropdown visibility status
  const navigate = useNavigate();

  // Extract all city array property names dynamically from your data file
  const availableCities = Object.keys(CITY_EVENTS || {});
  

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    navigate('/movies'); // Redirect to movies page immediately

    try {
      // API formatting: lowercase, remove spaces, add .json suffix
      const formattedQuery = `${searchQuery.toLowerCase().replace(/\s+/g, '')}.json`;

      const options = {
        method: 'GET',
        url: `https://imdb-movies-web-series-etc-search.p.rapidapi.com/${formattedQuery}`,
        headers: {
          'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
          'x-rapidapi-host': import.meta.env.VITE_RAPIDAPI_HOST
        }
      };

      const response = await axios.request(options);
      console.log("MY LIVE API DATA:", response.data);
      let dataPayload = response.data?.d || [];
      
      // 🚨 CRITICAL FIX: If the API sends back a single movie object instead of an array,
      // wrap it in brackets [] so your .map() function on the grid can read it perfectly!
      if (dataPayload && !Array.isArray(dataPayload) && typeof dataPayload === 'object') {
        dataPayload = [dataPayload];
      }
      
      setMoviesData(dataPayload); // Send arrays safely up to App.jsx
    } catch (error) {
      console.error("Global search call failed:", error);
      setMoviesData([]); // Reset to empty array on network failure
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="nav flex h-14 w-full items-center justify-between bg-backg px-4 text-black shadow-md relative z-50">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
        <div className="h-12 w-12">
          <img src={image} alt="BookItNow logo" className="h-full w-full object-contain" />
        </div>
        <div className="font-amatic text-3xl font-bold">BookItNow</div>
      </div>

      {/* 2. Outer wrapper container optimized as a submit form */}
      <form onSubmit={handleSearchSubmit} className="flex flex-1 items-center justify-center px-4">
        <div className="flex w-full max-w-xl items-center gap-2 h-7 border bg-backg px-3 py-2 shadow-sm hover:shadow-md focus-within:shadow-md">
          <Search className="h-4 w-4 text-gray-600" />
          
          {/* 3. Input element tracking layout values */}
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for movies, events, plays, sports and activities"
            className="w-full border-none bg-transparent outline-none text-black placeholder-gray-500"
          />
        </div>
      </form>

      <div className="flex items-center gap-4 relative">
        {/* City Select Toggle Target Container */}
        <div 
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-1 rounded-full px-2 py-1 hover:bg-white/60 cursor-pointer select-none border border-transparent active:border-gray-300"
        >
          <span className="capitalize">{selectedCity || "Mumbai"}</span>
          <ChevronDown className="h-4 w-4 shrink-0" />
        </div>

        {/* Floating Dropdown Component Menu Layout */}
        {dropdownOpen && (
          <div className="absolute top-10 right-28 w-44 max-h-60 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-xl py-1 text-sm text-black">
            {availableCities.map((cityName) => (
              <div
                key={cityName}
                onClick={() => {
                  setSelectedCity(cityName); // Update state value dynamically
                  setDropdownOpen(false); // Hide overlay list container elements
                }}
                className={`px-4 py-2 capitalize cursor-pointer transition-colors hover:bg-gray-100 ${
                  selectedCity === cityName ? 'font-bold text-tahiti bg-gray-50' : ''
                }`}
              >
                {cityName}
              </div>
            ))}
          </div>
        )}

        <button className="h-8 w-20 rounded-full bg-tahiti font-medium text-white">
          Sign in
        </button>
        <div className="rounded-full p-2 hover:bg-white/60 cursor-pointer">
          <Menu className="h-5 w-5" />
        </div>
      </div>
    </div>
  )
}

export default Navbar