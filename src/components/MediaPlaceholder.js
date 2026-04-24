export default function MediaPlaceholder({ type = 'photo', aspect = 'video' }) {
  const aspectClass = aspect === 'video' ? 'aspect-video' : 'aspect-square';
  
  return (
    <div className={`${aspectClass} w-full rounded-2xl glass-panel flex flex-col items-center justify-center text-zinc-500 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] group cursor-pointer overflow-hidden relative`}>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {type === 'video' ? (
        <svg className="w-12 h-12 mb-4 text-zinc-600 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ) : (
        <svg className="w-12 h-12 mb-4 text-zinc-600 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )}
      <span className="text-sm font-medium tracking-wide z-10">{type === 'video' ? 'מקום לסרטון' : 'מקום לתמונה'}</span>
    </div>
  );
}
