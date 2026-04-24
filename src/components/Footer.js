export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-800/50 py-10 mt-auto bg-black/80">
      <div className="max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-sm text-zinc-500 gap-2">
        <div className="font-semibold text-zinc-400">אראל לוי</div>
        <div>&copy; {new Date().getFullYear()} כל הזכויות שמורות. נבנה במקצועיות.</div>
      </div>
    </footer>
  );
}
