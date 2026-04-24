"use client";
import { useState, useEffect } from 'react';

export default function MongolInvasion() {
  const [invading, setInvading] = useState(false);
  const [horses, setHorses] = useState([]);

  useEffect(() => {
    if (!invading) return;
    
    // Create 150 horses using React state
    const newHorses = Array.from({ length: 150 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + 'vw',
      delay: Math.random() * 3, // Random delay up to 3s
      duration: Math.random() * 1 + 1, // Fall duration 1s to 2s
      scale: Math.random() * 2 + 1, // Random size
      rotation: Math.random() > 0.5 ? 45 : -45
    }));
    
    setHorses(newHorses);
    
    document.body.style.animation = 'shake 0.1s infinite';
    
    const endTimeout = setTimeout(() => {
      setInvading(false);
      setHorses([]);
      document.body.style.animation = 'none';
    }, 5500);

    return () => {
      clearTimeout(endTimeout);
      document.body.style.animation = 'none';
    };
  }, [invading]);

  const startInvasion = () => setInvading(true);

  return (
    <>
      <button 
        onClick={startInvasion}
        onTouchStart={(e) => { 
          if (!invading) {
            e.preventDefault(); 
            startInvasion(); 
          }
        }}
        disabled={invading}
        className="mt-16 px-6 md:px-10 py-4 md:py-5 rounded-3xl bg-gradient-to-r from-red-800 to-orange-700 text-white font-black text-lg md:text-2xl hover:scale-110 active:scale-95 transition-all animate-pulse uppercase tracking-widest border-4 border-yellow-500 shadow-[0_0_50px_rgba(220,38,38,0.9)] z-50 cursor-pointer w-[90vw] md:w-auto"
      >
        {invading ? '⚔️ המונגולים תוקפים!!! ⚔️' : '🐎 הזמן מתקפה מונגולית 🐎'}
      </button>

      {invading && (
        <div className="fixed inset-0 z-[2147483647] bg-red-950/90 backdrop-blur-xl flex flex-col items-center justify-center pointer-events-auto overflow-hidden">
          <h1 className="text-5xl md:text-8xl font-black text-white animate-pulse drop-shadow-[0_0_30px_rgba(255,255,255,1)] z-50 text-center px-4 leading-tight">
            ⚔️ מתקפה <br/>מונגולית ⚔️
          </h1>
          
          <div className="absolute inset-0 pointer-events-none">
            {horses.map(horse => (
              <div
                key={horse.id}
                className="absolute text-6xl drop-shadow-lg"
                style={{
                  left: horse.left,
                  top: '-100px',
                  transform: `scale(${horse.scale}) rotate(${horse.rotation}deg)`,
                  animation: `fall ${horse.duration}s ${horse.delay}s linear forwards`
                }}
              >
                🐎
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
