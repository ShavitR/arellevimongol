"use client";

import Link from 'next/link';
import { use } from 'react';

export default function TrollPage({ params }) {
  const { id } = use(params);

  const renderTrollContent = () => {
    switch (id) {
      case 'free-horse':
        return (
          <div className="flex flex-col items-center max-w-lg mx-auto text-center gap-8">
            <h1 className="text-5xl font-black text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)]">
              🐴 תביא ת'כסף!
            </h1>
            <p className="text-2xl font-bold">הסוס המונגולי שלך מוכן למשלוח.</p>
            <div className="bg-red-950 border-4 border-red-500 p-6 rounded-2xl w-full text-right">
              <h3 className="text-xl font-bold mb-4 border-b border-red-500 pb-2">פירוט הזמנה:</h3>
              <p className="flex justify-between text-lg"><span>סוס מונגולי:</span> <span>₪0.00</span></p>
              <p className="flex justify-between text-lg mt-2 text-red-400"><span>דמי טיפול ואראל:</span> <span>₪50,000.00</span></p>
            </div>
            <button className="w-full bg-green-600 hover:bg-green-500 text-white font-black text-3xl py-6 rounded-2xl animate-pulse" onMouseOver={(e) => {
              e.target.style.transform = `translate(${Math.random() * 300 - 150}px, ${Math.random() * 300 - 150}px)`;
            }}>
              שלם עכשיו
            </button>
          </div>
        );

      case 'arel-calling':
        return (
          <div className="flex flex-col items-center justify-center gap-12 text-center">
            <div className="text-9xl animate-bounce">📞</div>
            <h1 className="text-5xl font-black text-red-500 animate-pulse">אראל לוי מתקשר...</h1>
            <div className="flex gap-8">
              <button className="bg-green-600 text-white rounded-full w-24 h-24 text-2xl font-black shadow-[0_0_30px_green]" onMouseOver={(e) => {
                e.target.style.transform = `translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px)`;
              }}>ענה</button>
              <button className="bg-red-600 text-white rounded-full w-24 h-24 text-2xl font-black" onClick={(e) => alert('אין לך אומץ לנתק לאראל!')}>נתק</button>
            </div>
          </div>
        );

      case 'grow-taller':
        return (
          <div className="flex flex-col items-center h-[200vh] text-center w-full">
            <h1 className="text-5xl font-black text-blue-400 sticky top-10">מותח לך את עמוד השדרה...</h1>
            <div className="h-full w-4 bg-yellow-400 flex flex-col justify-between items-center text-black font-bold mt-20">
              {Array.from({length: 20}).map((_, i) => <div key={i} className="border-t-4 border-black w-8">-</div>)}
            </div>
            <h2 className="text-4xl text-red-500 mt-10">אאוץ׳.</h2>
          </div>
        );

      case 'mongol-singles':
      case 'mongol-singles-2':
        return (
          <div className="flex flex-col items-center bg-pink-900 border-8 border-pink-500 p-8 rounded-3xl max-w-md mx-auto text-center">
            <h1 className="text-4xl font-black text-pink-300 mb-6">מצאת התאמה! 💕</h1>
            <div className="text-9xl bg-white rounded-full w-48 h-48 flex items-center justify-center mb-6 border-4 border-pink-300">🐎</div>
            <h2 className="text-3xl font-bold">ג'ינגיס, 864</h2>
            <p className="text-xl mt-4">"אוהב לרכב בערבות, לשרוף כפרים, וטיולים ארוכים על החוף."</p>
            <button className="mt-8 bg-pink-500 text-white text-2xl font-black py-4 px-8 rounded-full w-full animate-bounce">
              שלח 100 מטבעות זהב להתחלת צ'אט
            </button>
          </div>
        );

      case 'horse-virus':
        return (
          <div className="flex flex-wrap text-5xl overflow-hidden w-[100vw] h-[100vh] absolute top-0 left-0 bg-red-900">
            {Array.from({length: 400}).map((_, i) => (
              <span key={i} className="animate-spin" style={{ animationDuration: `${Math.random() * 2 + 0.5}s` }}>🐎</span>
            ))}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <h1 className="text-8xl font-black text-white bg-black/80 p-10 border-8 border-red-500 shadow-[0_0_100px_red] text-center">
                הסוסים השתלטו!
              </h1>
            </div>
          </div>
        );

      case 'beard-secret':
        return (
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto gap-8">
            <h1 className="text-5xl font-black text-yellow-500">הסוד של אראל לזקן!</h1>
            <div className="bg-neutral-800 p-8 rounded-2xl border-4 border-neutral-600 text-right w-full text-2xl leading-relaxed">
              <p><strong>שלב 1:</strong> קח חופן אדמה מונגולית.</p>
              <p><strong>שלב 2:</strong> שפשף חזק על הפנים.</p>
              <p><strong>שלב 3:</strong> צעק "לכבוד החאן הגדול!"</p>
              <p><strong>שלב 4:</strong> תמתין 40 שנה.</p>
            </div>
          </div>
        );

      case 'become-midget':
        return (
          <div className="flex flex-col items-start bg-blue-950 p-10 rounded-3xl w-full max-w-xl mx-auto gap-4 border-l-8 border-blue-500">
            <h1 className="text-4xl font-black text-blue-300 mb-6">10 דרכים להפוך לגמד</h1>
            <p className="text-xl">1. כווץ את הכתפיים.</p>
            <p className="text-xl">2. סגוד לאראל לוי.</p>
            <p className="text-xl">3. סגוד לאראל לוי.</p>
            <p className="text-xl">4. סגוד לאראל לוי.</p>
            <p className="text-xl font-black text-red-400">5. (היי, אמרנו שמספר 4 ידהים אותך! נדהמת?)</p>
            <p className="text-xl">6. סגוד לאראל לוי.</p>
          </div>
        );

      case 'camera-on':
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="w-[90vw] max-w-2xl aspect-video bg-black border-8 border-red-600 rounded-3xl overflow-hidden relative shadow-[0_0_100px_rgba(220,38,38,0.5)]">
              <div className="absolute top-4 left-4 flex items-center gap-3">
                <div className="w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
                <span className="text-red-500 font-black tracking-widest">LIVE REC</span>
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-50 pointer-events-none">
                <div className="w-32 h-32 border-8 border-t-red-500 border-white/20 rounded-full animate-spin"></div>
                <p className="mt-8 text-2xl font-mono text-white tracking-[0.2em] animate-pulse">
                  מפענח תווי פנים...
                </p>
              </div>
            </div>
            <h2 className="text-3xl font-black mt-10 text-red-500 animate-bounce">
              אראל צופה בך. תשב ישר.
            </h2>
          </div>
        );

      case 'download-ram':
        return (
          <div className="flex flex-col items-center max-w-2xl mx-auto w-full px-4 gap-6">
            <h1 className="text-5xl font-black text-blue-400 text-center mb-8">מוריד RAM...</h1>
            <div className="w-full h-16 bg-gray-800 rounded-full overflow-hidden border-4 border-gray-600">
              <div className="h-full bg-blue-500 w-[99%]"></div>
            </div>
            <p className="text-3xl font-mono font-bold">99.9% הושלם</p>
            <p className="text-xl text-gray-400 mt-4">זמן נותר: אלפיים שנות אור. אנא המתן.</p>
          </div>
        );

      case 'midget-virus':
        return (
          <div className="w-full h-full bg-black flex flex-col items-start p-8 font-mono text-green-500 overflow-hidden absolute inset-0">
            <h1 className="text-red-500 text-4xl font-black mb-6">CRITICAL SYSTEM FAILURE</h1>
            <div className="flex flex-col gap-2 text-lg">
              <p>{"[root@mongol-sys] ~$ rm -rf /"}</p>
              <p className="text-white mt-4">Deleting C:\Windows\System32...</p>
              <p className="text-white">Deleting C:\Users\Documents\Pictures\...</p>
              <p className="text-white">Uploading browsing history to Arel Levi...</p>
              <p className="text-red-500 font-bold mt-4 animate-pulse">WARNING: 45 MIDGETS DETECTED ON MOTHERBOARD.</p>
            </div>
          </div>
        );

      case '1m-visitor':
        return (
          <div className="flex flex-col items-center justify-center text-center gap-10 animate-[pulse_0.1s_infinite]">
            <h1 className="text-[80px] font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-400 to-blue-500 filter drop-shadow-[0_0_20px_white]">
              מזל טוב!!!
            </h1>
            <h3 className="text-5xl font-black text-red-500 bg-black border-8 border-red-500 p-8 rounded-[50px] shadow-[0_0_100px_red]">
              זכית בכלום!
            </h3>
          </div>
        );

      case 'stolen-horses':
        return (
          <div className="flex flex-col items-center bg-gray-900 border-2 border-gray-600 rounded-lg p-10 max-w-xl mx-auto w-full text-center shadow-2xl">
            <h1 className="text-4xl font-bold text-red-500 mb-8 border-b-2 border-red-500 pb-4">בנק החאן הגדול בע״מ</h1>
            <h2 className="text-2xl text-gray-400">יתרת עו"ש (בסוסים):</h2>
            <p className="text-8xl font-black text-red-600 my-6">0.00</p>
            <p className="text-xl text-yellow-400 bg-yellow-900/30 p-4 rounded text-center">הערת מנהל סניף: "אראל לוי ביצע משיכה של כל הנכסים שלך לפני 5 דקות."</p>
          </div>
        );

      case 'location-tracked':
        return (
          <div className="flex flex-col items-center justify-center h-full relative">
            <div className="w-96 h-96 border-4 border-green-500 rounded-full relative flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 border-[1px] border-green-500/30 rounded-full scale-50"></div>
              <div className="absolute inset-0 border-[1px] border-green-500/30 rounded-full scale-75"></div>
              <div className="w-full h-[2px] bg-green-500/50 absolute top-1/2"></div>
              <div className="h-full w-[2px] bg-green-500/50 absolute left-1/2"></div>
              <div className="w-1/2 h-full bg-gradient-to-r from-transparent to-green-500/50 absolute left-1/2 origin-left animate-spin" style={{ animationDuration: '3s' }}></div>
              <div className="w-4 h-4 bg-red-500 rounded-full absolute top-1/4 right-1/4 animate-ping"></div>
            </div>
            <h1 className="text-4xl font-mono text-green-500 mt-10 text-center uppercase tracking-[0.2em] animate-pulse">
              Target Locked.<br/>Archers Dispatched.
            </h1>
          </div>
        );

      case 'dont-click':
        return (
          <div className="flex flex-col items-center justify-center h-[100vh] w-[100vw] absolute inset-0 bg-neutral-900 overflow-hidden">
            <button className="bg-red-600 text-white font-black text-5xl rounded-full w-96 h-96 shadow-[0_0_100px_red] transition-all" onClick={(e) => {
              e.target.innerText = "אמרתי לא ללחוץ!!!";
              e.target.style.transform = "scale(5)";
              e.target.style.transition = "all 0.1s";
            }}>
              אל תלחץ
            </button>
          </div>
        );

      case 'slow-internet':
        return (
          <div className="flex flex-col items-center justify-center gap-10">
            <div className="w-32 h-32 border-8 border-neutral-800 border-t-white rounded-full animate-spin" style={{ animationDuration: '10s' }}></div>
            <h1 className="text-3xl text-neutral-500 font-mono">טוען את האגו של אראל...</h1>
            <p className="text-sm text-neutral-700">זה עלול לקחת כמה עשורים.</p>
          </div>
        );

      case 'sale':
        return (
          <div className="flex flex-col items-center max-w-xl mx-auto border-8 border-yellow-500 bg-yellow-900 p-10 text-center rounded-[50px]">
            <h1 className="text-6xl font-black text-yellow-300 drop-shadow-md mb-6">מבצע טירוף!!!</h1>
            <p className="text-3xl font-bold mb-8">קנה מונגולי שלם במחיר מלא...</p>
            <div className="text-8xl bg-black rounded-3xl p-6 border-4 border-yellow-500 mb-8 transform -rotate-12">
              ✂️ 🐎
            </div>
            <p className="text-4xl font-black text-red-400 bg-black p-4 inline-block transform rotate-6">
              וקבל חצי חינם!
            </p>
          </div>
        );

      case 'battery-explode':
        return (
          <div className="flex flex-col items-center justify-center text-center absolute inset-0 bg-red-950">
            <h1 className="text-[200px] font-black text-red-500 animate-ping">3</h1>
            <h2 className="text-5xl font-bold mt-10">הסוללה עומדת להתפוצץ</h2>
          </div>
        );

      case 'system-warning':
        return (
          <div className="absolute inset-0 bg-blue-700 text-white font-mono p-12 flex flex-col items-start gap-6 cursor-none select-none">
            <div className="bg-white text-blue-700 px-4 py-1 text-2xl font-bold mb-4">Windows</div>
            <p className="text-2xl">A fatal exception 0E has occurred at MONGOL:01934.</p>
            <p className="text-2xl">Your system has been compromised by Arel Levi.</p>
            <br/>
            <p className="text-2xl">* Press any key to surrender your horses.</p>
            <p className="text-2xl">* Press CTRL+ALT+DEL to cry.</p>
            <p className="text-2xl mt-12 animate-pulse">Press any key to continue _</p>
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center text-center gap-8">
            <div className="text-9xl mb-8">🤡</div>
            <h1 className="text-6xl md:text-8xl font-black text-red-500">נפלת בפח!</h1>
            <p className="text-2xl font-bold">המונגולים צוחקים עליך עכשיו.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-[100vh] min-w-[100vw] bg-neutral-950 text-white flex flex-col items-center justify-center p-4 relative overflow-x-hidden rtl absolute inset-0 z-[99999999999]">
      {renderTrollContent()}
      
      <Link 
        href="/"
        className="fixed bottom-8 px-8 py-4 bg-neutral-800 hover:bg-neutral-700 rounded-full font-bold text-xl transition-colors border border-neutral-600 shadow-xl z-50 opacity-50 hover:opacity-100"
      >
        חזור למקום בטוח (או שלא)
      </Link>
    </div>
  );
}
