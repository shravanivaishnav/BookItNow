import React from 'react';
import Landing from '../components/features/landing';

const Home = () => {
  return (
    /* The outer landing wrapper stays position-relative to stack your content layers safely */
    <div className="relative min-h-screen w-full overflow-hidden bg-black pt-6 md:pt-8 flex flex-col">
      
      {/* 🛠️ STEP 1: Fully optimized background cover image layers */}
      <img
        src="https://i.pinimg.com/736x/c8/85/d7/c885d78b3ffc4cdc9ef45f4058897398.jpg"
        alt="Home background"
        className="absolute inset-0 z-0 h-full w-full object-cover opacity-15 select-none pointer-events-none"
      />
      
      {/* Absolute dark screen tint overlay */}
      <div className="absolute inset-0 bg-black opacity-5 pointer-events-none z-0" />

      {/* 🛠️ STEP 2: The Core Landing Grid Content Engine */}
      <div className="relative z-10 w-full flex-1 flex flex-col">
        <Landing />
      </div>
      
    </div>
  );
};

export default Home;