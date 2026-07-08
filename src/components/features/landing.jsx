import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Register the React plugin with GSAP core
gsap.registerPlugin(useGSAP);

export default function AnimatedText() {
  const container = useRef(null);

  useGSAP(() => {
    // 1. Letters coming from upwards (y: -100)
    gsap.from('.from-up', {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: 'back.out(1.7)',
      stagger: 0.1 // Staggers the arrival of B, O, O, K and N, O, W
    });

    // 2. Letters coming from downwards (y: 100)
    gsap.from('.from-down', {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'back.out(1.7)',
      stagger: 0.1
    });
  }, { scope: container }); // Scope ensures GSAP only looks for classes inside this component container

  return (
    <div 
      ref={container} 
      className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white"
    >
      {/* Container holding the words */}
      <div className="flex gap-6 font-fascinate text-6xl md:text-8xl tracking-wider">
        
        {/* WORD 1: B O O K (Upwards) */}
        <div className="flex">
          <span className="from-up inline-block">B</span>
          <span className="from-up inline-block">O</span>
          <span className="from-up inline-block">O</span>
          <span className="from-up inline-block">K</span>
        </div>

        {/* WORD 2: I T (Downwards) */}
        <div className="flex text-yellow-400">
          <span className="from-down inline-block">I</span>
          <span className="from-down inline-block">T</span>
        </div>

        {/* WORD 3: N O W (Upwards) */}
        <div className="flex">
          <span className="from-up inline-block">N</span>
          <span className="from-up inline-block">O</span>
          <span className="from-up inline-block">W</span>
        </div>

      </div>
    </div>
  );
}