import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full border-b border-zinc-800/50 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg md:text-xl font-bold text-white tracking-tight hover:text-primary transition-colors whitespace-nowrap">
          אראל לוי
        </Link>
        <div className="flex gap-4 md:gap-8 text-xs md:text-sm font-medium text-zinc-400">
          <Link href="/" className="hover:text-white transition-colors">ראשי</Link>
          <Link href="/about" className="hover:text-white transition-colors">אודות</Link>
          <Link href="/media" className="hover:text-white transition-colors">גלריה</Link>
        </div>
      </div>
    </nav>
  );
}
