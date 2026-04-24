import Link from 'next/link';
import MediaPlaceholder from '@/components/MediaPlaceholder';
import RunawayButton from '@/components/RunawayButton';
import MongolInvasion from '@/components/MongolInvasion';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[calc(100vh-4rem)] bg-gradient-to-b from-black via-zinc-950 to-black relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-dark/20 rounded-full blur-[120px] pointer-events-none" />

      <main className="z-10 flex flex-col items-center text-center px-6 py-20 max-w-4xl w-full">
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white via-zinc-200 to-zinc-500">
          אראל לוי
        </h1>
        <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl leading-relaxed mb-10 font-medium">
          ברוכים הבאים לאתר הרשמי. כאן תמצאו את כל המידע, התמונות והסרטונים.
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-6 mb-10 min-h-[100px] w-full relative">
          <RunawayButton>
            <Link href="/about" className="inline-block px-8 py-4 rounded-full bg-primary text-white font-semibold text-lg shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              נסו ללחוץ עליי 🤏
            </Link>
          </RunawayButton>
          <Link href="/media" className="px-8 py-4 rounded-full bg-zinc-900 border border-zinc-800 text-white font-semibold text-lg hover:bg-zinc-800 transition-colors z-10">
            לגלריה
          </Link>
        </div>

        <MongolInvasion />

        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <MediaPlaceholder type="video" aspect="video" />
          <MediaPlaceholder type="photo" aspect="video" />
        </div>
      </main>
    </div>
  );
}
