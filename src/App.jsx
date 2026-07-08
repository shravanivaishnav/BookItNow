import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import * as AllEventData from './dataset/eventsdata';

// Common Layout Elements
import Navbar from './components/common/Navbar1'; 
import Navbar2 from './components/common/Navbar2';
import Footer from './components/common/Footer';

// Core Application Pages
import Home from './pages/Home';
import Movies from './pages/Movies';
import Events from './pages/Events';
import Sports from './pages/Sports';
import Login from './pages/Login';
import Plays from './pages/Plays';

const App = () => {
  // Shared global state linking Navbar search actions to the Movies display engine
  const [moviesData, setMoviesData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCity, setSelectedCity] = useState("mumbai"); // Global city memory

  return (
    <Router>
      <div className='min-h-screen w-full bg-white text-black'>
        <Navbar 
          setMoviesData={setMoviesData} 
          setLoading={setLoading} 
          selectedCity={selectedCity}
          setSelectedCity={setSelectedCity}
        />
        <Navbar2 />

        <main className='px-3 py-4 sm:px-4 md:px-6 lg:px-8'>
          <Routes>
          <Route path='/' element={<Home />} />
          
          <Route path='/plays' element={<Plays selectedCity={selectedCity} />} />

          {/* Feed the real-time API results payload down into your filtered view */}
          <Route 
            path='/movies' 
            element={<Movies moviesData={moviesData} loading={loading} selectedCity={selectedCity} />} 
          />
          <Route path='/sports' element={<Sports selectedCity={selectedCity} />} />
          
          {/* Dynamic city filtered local dataset page view */}
          <Route 
            path='/events' 
            element={<Events selectedCity={selectedCity} />} 
          />
          
          <Route path='/login' element={<Login />} />
          
          {/* Fallback Route Handler */}
          <Route
            path='*'
            element={
              <div className='py-20 text-center text-gray-400'>
                <h2 className='text-xl font-semibold'>404 - Page Not Found</h2>
              </div>
            }
          />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;