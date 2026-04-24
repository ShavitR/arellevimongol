"use client";

import { useState } from 'react';

export default function RunawayButton({ children, className = "" }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const moveButton = (e) => {
    // If it's a touch event, we want to prevent default so they can't click it
    if (e.type === 'touchstart' && e.cancelable) {
      e.preventDefault();
    }
    // Constrain movement to viewport
    const maxX = Math.min(window.innerWidth / 2 - 100, 300); 
    const maxY = Math.min(window.innerHeight / 2 - 50, 200); 
    
    const randomX = (Math.random() - 0.5) * maxX * 2; 
    const randomY = (Math.random() - 0.5) * maxY * 2; 
    setPosition({ x: randomX, y: randomY });
  };

  return (
    <button
      onMouseEnter={moveButton}
      onTouchStart={moveButton}
      style={{ 
        transform: `translate(${position.x}px, ${position.y}px)`, 
        transition: 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)' 
      }}
      className={`relative z-50 ${className}`}
      onClick={() => alert("הצלחת לתפוס אותו! אבל הוא נמוך מדי כדי לענות...")}
    >
      {children}
    </button>
  );
}
