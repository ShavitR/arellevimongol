"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function MobileTrolls() {
  const [trolls, setTrolls] = useState([]);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Only run on mobile, and NOT on the dedicated troll pages
    if (window.innerWidth >= 768 || (pathname && pathname.startsWith('/troll'))) {
      setTrolls([]);
      return;
    }

    const spawnMobileTroll = () => {
      setTrolls(prev => {
        if (prev.length > 0) return prev; // Only one mobile troll at a time
        
        const availableTrolls = ['battery', 'hair', 'call', 'whatsapp'];
        const trollType = availableTrolls[Math.floor(Math.random() * availableTrolls.length)];
        
        return [{ id: Date.now(), type: trollType }];
      });
    };

    // Spawn first mobile troll after 5 seconds
    const initialTimeout = setTimeout(spawnMobileTroll, 5000);

    // Then spawn more every 20 seconds
    const interval = setInterval(spawnMobileTroll, 20000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [pathname]);

  const closeTroll = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setTrolls(prev => prev.filter(t => t.id !== id));
  };

  const navigateTo = (path) => {
    router.push(path);
  };

  if (trolls.length === 0) return null;

  return (
    <>
      {trolls.map((troll) => {
        if (troll.type === 'battery') {
          return (
            <div key={troll.id} className="fixed inset-0 z-[2147483647] flex items-center justify-center bg-black/40 pointer-events-auto backdrop-blur-sm px-4">
              <div className="bg-[#1C1C1E] text-white w-full max-w-[300px] rounded-[14px] text-center overflow-hidden flex flex-col items-center">
                <div className="pt-5 px-4 pb-4">
                  <h3 className="font-semibold text-[17px] mb-1">Low Battery</h3>
                  <p className="text-[13px] text-gray-300">1% Battery Remaining.<br/>Arel Levi has drained your power.</p>
                </div>
                <div className="w-full flex border-t border-gray-700 h-[44px]">
                  <button 
                    onTouchStart={(e) => closeTroll(e, troll.id)}
                    onClick={(e) => closeTroll(e, troll.id)}
                    className="w-1/2 border-r border-gray-700 text-[#0A84FF] font-normal text-[17px] active:bg-gray-800"
                  >
                    Close
                  </button>
                  <button 
                    onTouchStart={() => navigateTo('/troll/battery-explode')}
                    onClick={() => navigateTo('/troll/battery-explode')}
                    className="w-1/2 text-[#0A84FF] font-semibold text-[17px] active:bg-gray-800"
                  >
                    Low Power Mode
                  </button>
                </div>
              </div>
            </div>
          );
        }

        if (troll.type === 'hair') {
          return (
            <svg 
              key={troll.id}
              onTouchStart={(e) => {
                e.target.style.top = Math.random() * 80 + 'vh';
                e.target.style.left = Math.random() * 80 + 'vw';
                e.target.style.transform = `rotate(${Math.random() * 360}deg)`;
              }}
              className="fixed z-[2147483647] pointer-events-auto transition-all duration-300"
              style={{
                top: Math.random() * 50 + 20 + 'vh',
                left: Math.random() * 50 + 20 + 'vw',
                width: '60px',
                height: '80px',
              }}
              viewBox="0 0 100 100"
            >
              <path 
                d="M10,10 Q40,90 90,40" 
                fill="none" 
                stroke="#111" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                className="opacity-70 drop-shadow-sm filter blur-[0.3px]"
              />
            </svg>
          );
        }

        if (troll.type === 'call') {
          return (
            <div key={troll.id} className="fixed inset-0 z-[2147483647] bg-[#1a1a1a] flex flex-col items-center pt-20 pointer-events-auto">
              <div className="text-center mb-auto">
                <p className="text-gray-400 text-xl mb-2">incoming call</p>
                <h1 className="text-white text-5xl font-light tracking-wide">Arel Levi</h1>
              </div>
              <div className="flex w-full justify-around pb-24 px-8 mt-auto gap-8">
                <button 
                  onTouchStart={(e) => {
                    e.target.style.transform = `translate(${Math.random() * 100 - 50}px, ${Math.random() * -100}px)`;
                  }}
                  className="w-20 h-20 rounded-full bg-[#FF3B30] flex flex-col items-center justify-center text-white transition-all duration-200"
                >
                  <div className="text-3xl rotate-[135deg]">📞</div>
                  <span className="text-xs mt-1 absolute -bottom-6 text-gray-300">Decline</span>
                </button>
                <button 
                  onTouchStart={() => navigateTo('/troll/arel-calling')}
                  onClick={() => navigateTo('/troll/arel-calling')}
                  className="w-20 h-20 rounded-full bg-[#34C759] flex flex-col items-center justify-center text-white shadow-[0_0_20px_#34C759] animate-pulse"
                >
                  <div className="text-3xl animate-[bounce_0.5s_infinite]">📞</div>
                  <span className="text-xs mt-1 absolute -bottom-6 text-gray-300">Accept</span>
                </button>
              </div>
            </div>
          );
        }

        if (troll.type === 'whatsapp') {
          return (
            <div 
              key={troll.id} 
              onTouchStart={() => navigateTo('/troll/location-tracked')}
              onClick={() => navigateTo('/troll/location-tracked')}
              className="fixed top-2 left-2 right-2 z-[2147483647] pointer-events-auto bg-[#1C1C1E] rounded-2xl p-4 flex gap-3 shadow-2xl border border-gray-800 animate-[slideDown_0.3s_ease-out] cursor-pointer"
              style={{ animation: 'slideDown 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
            >
              <div className="w-10 h-10 rounded-md bg-[#25D366] flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-semibold text-white text-[15px]">WhatsApp</h4>
                  <span className="text-gray-400 text-xs">now</span>
                </div>
                <p className="font-semibold text-white text-[14px] leading-tight">Arel Levi</p>
                <p className="text-gray-300 text-[14px] leading-tight mt-0.5">I know where you live. Send horses.</p>
              </div>
            </div>
          );
        }

        return null;
      })}
    </>
  );
}
