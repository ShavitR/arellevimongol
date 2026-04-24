"use client";

import { useEffect, useState } from "react";
import TrollPopups from "./TrollPopups";
import MobileTrolls from "./MobileTrolls";

const NOTIFICATIONS = [
  "אזהרה: אראל לוי שועט לעברך על סוס... 🐎",
  "שגיאה: אתה גבוה מדי כדי לגלוש באתר הזה 🤏",
  "המערכת מזהה פעילות מונגולית חשודה באזורך",
  "אראל דורש תשלום במטבעות זהב או סוסים",
  "הגובה הממוצע של העמוד ירד ב-10 ס״מ מאז שנכנסת",
  "מתקפת חיצים מונגולית תחל בעוד 3... 2... 1..."
];

export default function TrollProvider({ children }) {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    // Fake Notifications
    const interval = setInterval(() => {
      const randomMsg = NOTIFICATIONS[Math.floor(Math.random() * NOTIFICATIONS.length)];
      setToast(randomMsg);
      
      setTimeout(() => setToast(null), 4000);
    }, 8000); // Every 8 seconds

    // Shrink random elements occasionally
    const shrinkInterval = setInterval(() => {
      const elements = document.querySelectorAll('p, h1, h2, h3, a');
      if (elements.length > 0) {
        const randomEl = elements[Math.floor(Math.random() * elements.length)];
        
        const trollType = Math.random();
        if (trollType > 0.7) {
          // Blur troll
          randomEl.classList.add('troll-blur');
          setTimeout(() => randomEl.classList.remove('troll-blur'), 4000);
        } else if (trollType > 0.4) {
          // Shrink troll
          randomEl.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
          randomEl.style.transform = 'scale(0.1) rotate(' + (Math.random() * 180 - 90) + 'deg)';
          randomEl.style.opacity = '0.5';
          setTimeout(() => {
            if (randomEl) {
              randomEl.style.transform = 'none';
              randomEl.style.opacity = '1';
            }
          }, 3000);
        }
      }
    }, 4000);

    // Extreme Trolls (Barrel roll & Invert)
    const extremeTrollInterval = setInterval(() => {
      const rand = Math.random();
      if (rand > 0.8) {
        document.body.classList.add('troll-spin');
        setTimeout(() => document.body.classList.remove('troll-spin'), 2100);
      } else if (rand > 0.5) {
        document.body.classList.add('troll-invert');
        setTimeout(() => document.body.classList.remove('troll-invert'), 3000);
      }
    }, 20000);

    // Scroll Teleport Troll
    const handleScroll = () => {
      if (Math.random() > 0.98) {
        window.scrollTo({
          top: Math.random() * document.body.scrollHeight,
          behavior: 'smooth'
        });
      }
    };
    window.addEventListener('scroll', handleScroll);

    // Custom Cursor Emojis
    const handleMouseMove = (e) => {
      if (Math.random() > 0.85) { 
        const emoji = document.createElement('div');
        emoji.className = 'fixed pointer-events-none z-[10000] text-3xl select-none';
        emoji.style.left = e.clientX + 'px';
        emoji.style.top = e.clientY + 'px';
        emoji.innerText = Math.random() > 0.5 ? '🐎' : '🤏';
        
        document.body.appendChild(emoji);
        
        try {
          emoji.animate([
            { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
            { transform: `translate(${(Math.random() - 0.5) * 150}px, ${Math.random() * 150 + 50}px) scale(0)`, opacity: 0 }
          ], {
            duration: 1000 + Math.random() * 500,
            easing: 'ease-out'
          }).onfinish = () => emoji.remove();
        } catch (e) {
          setTimeout(() => emoji.remove(), 1000);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleMouseMove);

    return () => {
      clearInterval(interval);
      clearInterval(shrinkInterval);
      clearInterval(extremeTrollInterval);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {children}
      
      {/* Obnoxious Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-[9999] bg-red-600/95 text-white px-4 md:px-8 py-3 md:py-5 rounded-2xl shadow-[0_0_80px_rgba(220,38,38,0.9)] border-4 border-red-400 backdrop-blur-md font-black text-sm md:text-2xl animate-bounce text-center w-[90vw] md:w-auto md:min-w-[300px] pointer-events-none">
          {toast}
        </div>
      )}

      {/* Container for native DOM appends to fix iOS Safari paint bugs */}
      <div id="troll-container" className="fixed inset-0 pointer-events-none z-[2147483647]"></div>

      <TrollPopups />
      <MobileTrolls />
    </>
  );
}
