import { useState, useEffect, useRef } from 'react'

import './css/App.css';
import Loader from './Loader.tsx';
import Hero from './Hero.tsx';
import WorkSection from './WorkSection.tsx';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';
import Contact from './Contact.tsx';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // This ref will hold the LocomotiveScroll instance
  const scrollRef = useRef<LocomotiveScroll | null>(null);

  useEffect(() => {
    if (!isLoading && containerRef.current) {
      // Initialize Locomotive Scroll after the loader is gone and the container is rendered.
      scrollRef.current = new LocomotiveScroll({
        el: containerRef.current,
        smooth: true,
      });
    }

    // Cleanup function to destroy the scroll instance when the component unmounts
    // or when `isLoading` becomes true again.
    return () => {
      scrollRef.current?.destroy();
      scrollRef.current = null;
    };
  }, [isLoading]); // The effect runs whenever `isLoading` changes.

  const handleLoaderComplete = () => {
    setIsLoading(false); // When the loader calls onComplete, stop loading
  };
  
  return (
    <div>
      {isLoading && (
        <Loader onComplete={handleLoaderComplete} />
      )}
      {/* We render the main content only when loading is complete */}
      {/* This ensures locomotive-scroll initializes with the correct page height */}
    
        <div ref={containerRef} data-scroll-container>
          <Hero loaderFinished={!isLoading} />
          <WorkSection  />
          <Contact />
        </div>
      )
    </div>
  )
}

export default App;