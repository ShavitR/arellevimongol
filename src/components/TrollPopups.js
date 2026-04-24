"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function TrollPopups() {
  const [ads, setAds] = useState([]);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Disable fake ads entirely when on a dedicated troll landing page
    if (pathname && pathname.startsWith('/troll')) {
      setAds([]);
      return;
    }

    const spawnAd = () => {
      setAds(prev => {
        if (window.innerWidth < 768) return prev; // Desktop ONLY
        if (prev.length >= 6) return prev; 
        
        const isMobile = false; // Forced false since it's desktop only
        
        const adTemplates = [
          { id: 'free-horse', text: "זכית בסוס מונגולי חינם! לחץ כאן" },
          { id: 'arel-calling', text: "אראל קורא לך..." },
          { id: 'grow-taller', text: "הגדל את הגובה שלך ב-20 ס״מ תוך שבוע!" },
          { id: 'mongol-singles', text: "חם באזורך: גמדים מונגולים פנויים!" },
          { id: 'horse-virus', text: "המחשב שלך נדבק בווירוס סוסים! לחץ לניקוי" },
          { id: 'beard-secret', text: "הסוד שרופאים מסתירים לגידול זקן מונגולי!" },
          { id: 'become-midget', text: "10 דרכים להפוך לגמד. מספר 4 ידהים אתכם!" },
          { id: 'camera-on', text: "אזהרה: המצלמה שלך מופעלת! אראל מסתכל עליך 👁️" },
          { id: 'download-ram', text: "הורד עוד ראם (RAM) בחינם עכשיו! לחץ כאן!" },
          { id: '1m-visitor', text: "מזל טוב! אתה הגולש ה-1,000,000 באתר! זכית בכלום." },
          { id: 'mongol-singles-2', text: "רווקות מונגוליות מחכות לך מעבר לפינה..." },
          { id: 'stolen-horses', text: "אזהרת אבטחה חמורה: מישהו גנב לך את כל הסוסים!" },
          { id: 'location-tracked', text: "מיקומך אותר ונשלח לכוחות הצבא המונגולי. אל תזוז." },
          { id: 'dont-click', text: "לחץ כאן כדי לא ללחוץ כאן!" },
          { id: 'slow-internet', text: "האינטרנט שלך איטי מדי בשביל להכיל את הגדולה של אראל!" },
          { id: 'sale', text: "מבצע חסר תקדים: קנה מונגולי אחד, קבל חצי חינם!" },
          { id: 'midget-virus', text: "נמצאו 45 וירוסים מסוג 'גמד' על המכשיר שלך! רוץ!" },
          { id: 'battery-explode', text: "הסוללה שלך תתפוצץ בעוד 3... 2... סתם." },
          { id: 'system-warning', text: isMobile ? "אזהרת מערכת: המכשיר שלך עמוס במונגולים!" : "הורד אנטי-וירוס עכשיו!" }
        ];
        
        const colors = ['bg-yellow-400 text-black', 'bg-blue-600 text-white', 'bg-green-500 text-white', 'bg-fuchsia-600 text-white', 'bg-red-500 text-white', 'bg-cyan-400 text-black', 'bg-orange-500 text-white'];
        
        const activeIds = prev.map(ad => ad.id);
        const availableTemplates = adTemplates.filter(t => !activeIds.includes(t.id));
        
        if (availableTemplates.length === 0) return prev;
        
        const template = availableTemplates[Math.floor(Math.random() * availableTemplates.length)];
        
        // Calculate safe bounds so the ad NEVER renders off-screen
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        const adWidth = isMobile ? windowWidth * 0.85 : 300;
        const maxLeftPx = Math.max(10, windowWidth - adWidth - 20); 
        const maxTopPx = Math.max(10, windowHeight - 250); 
        
        const newAd = {
          uid: Date.now(),
          id: template.id,
          left: Math.floor(Math.random() * maxLeftPx) + 'px',
          top: Math.floor(Math.random() * maxTopPx) + 'px',
          text: template.text,
          color: colors[Math.floor(Math.random() * colors.length)]
        };
        
        return [...prev, newAd];
      });
    };

    // Spawn first ad immediately after 1.5 seconds of load
    const initialTimeout = setTimeout(spawnAd, 1500);

    // Then spawn more every 15 seconds
    const interval = setInterval(spawnAd, 15000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [pathname]);

  const closeAd = (e, uid) => {
    e.preventDefault();
    e.stopPropagation();
    setAds(prev => prev.filter(ad => ad.uid !== uid));
  };

  const handleAdClick = (id) => {
    router.push(`/troll/${id}`);
  };

  if (ads.length === 0) return null;

  return (
    <>
      {ads.map((ad, index) => (
        <div 
          key={ad.uid} 
          onClick={() => handleAdClick(ad.id)}
          role="button"
          tabIndex={0}
          className={`fixed p-5 md:p-6 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.8)] border-4 border-white ${ad.color} animate-bounce flex flex-col w-[85vw] max-w-[300px] cursor-pointer hover:scale-105 transition-transform`}
          style={{ left: ad.left, top: ad.top, zIndex: 2147483640 + index }}
        >
          <button 
            onTouchStart={(e) => closeAd(e, ad.uid)} 
            onClick={(e) => closeAd(e, ad.uid)} 
            className="absolute -top-5 -right-5 text-white bg-black border-4 border-white font-black text-2xl hover:bg-red-600 rounded-full w-12 h-12 flex items-center justify-center leading-none shadow-xl z-10 cursor-pointer transition-transform hover:scale-110 active:scale-95"
            aria-label="Close"
          >
            X
          </button>
          <h3 className="font-black text-xl md:text-2xl leading-tight mt-1 text-center pointer-events-none">{ad.text}</h3>
        </div>
      ))}
    </>
  );
}
