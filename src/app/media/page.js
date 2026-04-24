import MediaPlaceholder from '@/components/MediaPlaceholder';

export default function Media() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-24 w-full">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">גלריית מדיה</h1>
        <p className="text-xl text-zinc-400">תמונות וסרטונים בלעדיים של אראל לוי</p>
      </div>

      <div className="space-y-20">
        <section>
          <h2 className="text-2xl font-semibold mb-8 border-b border-zinc-800 pb-4 text-zinc-200">סרטונים נבחרים</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <MediaPlaceholder type="video" aspect="video" />
            <MediaPlaceholder type="video" aspect="video" />
            <MediaPlaceholder type="video" aspect="video" />
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-8 border-b border-zinc-800 pb-4 text-zinc-200">גלריית תמונות</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <MediaPlaceholder type="photo" aspect="square" />
            <MediaPlaceholder type="photo" aspect="square" />
            <MediaPlaceholder type="photo" aspect="square" />
            <MediaPlaceholder type="photo" aspect="square" />
            <MediaPlaceholder type="photo" aspect="square" />
            <MediaPlaceholder type="photo" aspect="square" />
            <MediaPlaceholder type="photo" aspect="square" />
            <MediaPlaceholder type="photo" aspect="square" />
          </div>
        </section>
      </div>
    </div>
  );
}
