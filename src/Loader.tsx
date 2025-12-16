import { useState, useEffect, useRef } from 'react'

import './css/Loader.css'

// Define the correct type for the setter function
type LoadStateSetter = (state: 'active' | 'up' | 'hidden' | 'faded-in') => void;

const SwitchHello = ({ setLoadState, loadState }: { setLoadState: LoadStateSetter, loadState: string }) => {
    const [count, setCount] = useState(0);
    const cycleTimerRef = useRef<number | undefined>(undefined);
    
    const helloArr = [
      "• Hello", "• Здравствуйте", "• Hallo", "• Hej", "• Bonjour",
      "• Sveiki :", "• Sveiki :)", "• Sveiki :)", "• Sveiki ;)" 
    ];
    const ARR_LENGTH = helloArr.length;
    
    // --- The Recursive Cycle Function ---
const cycleGreeting = () => {
    // 1. Assign the ID to the ref (mutable object)
    cycleTimerRef.current = setTimeout(() => {
        
        setCount(prevCount => {
          console.log(`Current Index: ${prevCount}, Greeting: ${helloArr[prevCount]}`);
            // 2. CHECK FOR END OF CYCLE
            if (prevCount === ARR_LENGTH - 1) { 
                
                // If we are at the end, stop everything and schedule transition.
                if (cycleTimerRef.current) {
                    clearTimeout(cycleTimerRef.current);
                }
                setTimeout(() => { setLoadState('up'); }, 700); 
                
                // Return the final index (e.g., 8)
                return prevCount; 
            } 
            
            // 3. SCHEDULE NEXT TICK & INCREMENT
            // Schedule the next cycle immediately, BEFORE returning the incremented state.
            cycleGreeting(); 
            
            return prevCount + 1; // Increment normally
        });

    }, 130); 
};

    // --- useEffect: Manages Starting and Unmounting ---
    useEffect(() => {
        // 2. Start the cycle ONLY when the parent state transitions to 'faded-in'
        if (loadState === 'faded-in') {
            cycleGreeting(); 
        }

        // Cleanup: Clear the timer using the ref when the component unmounts
        return () => {
             if (cycleTimerRef.current) {
                clearTimeout(cycleTimerRef.current);
             }
        };
    }, [loadState]); 

    // --- RENDER ---
    // If we've already finished the cycle, just return the locked final greeting.
    // However, since the state is locked via isFinished, we can just render count.
    return (
      <h1 className={`loading load-h1 ${loadState === 'active' ? 'animate-fade' : ''}`}>
        {helloArr[count]}
      </h1>
    );
};


function Loader({ onComplete }: { onComplete: () => void }) {
  const [loadState, setLoadState] = useState('active');
  useEffect(() => {
    if (loadState === 'active') {
      const fadeTimerID = setTimeout(() => {
        setLoadState('faded-in');
      }, 1000); 

      return () => clearTimeout(fadeTimerID);
    }
  }, [loadState]);

  const handleWrapperAnimationEnd = (event: React.AnimationEvent<HTMLDivElement>) => {
    if (event.animationName === 'hello-goup') {
      setLoadState('hidden');  
      onComplete();
    }
  };

  const finalWrapperClasses = `loading load-wrapper 
    ${loadState === 'up' ? 'load-wrapper-anim-up' : ''}`;


  if (loadState === 'hidden') {
    return (<></>);
  }

  return (
    <>
      <div
        className={finalWrapperClasses}
        onAnimationEnd={handleWrapperAnimationEnd}>
        <div className='loading load-main'>
          {/* 🎯 Pass BOTH setLoadState and current loadState */}
          <SwitchHello setLoadState={setLoadState} loadState={loadState} />
        </div>
        <div className='loading load-round-bottom' />
      </div>
    </>
  );
}

export default Loader;