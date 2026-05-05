const galleryItems = [
  { emoji: "☕", gradient: "linear-gradient(135deg, #C47B30, #8B5210)", big: true },
  { emoji: "🍵", gradient: "linear-gradient(135deg, #4A6741, #2E4228)", big: false },
  { emoji: "🌮", gradient: "linear-gradient(135deg, #8B5210, #5C3408)", big: false },
  { emoji: "🫓", gradient: "linear-gradient(135deg, #E09040, #C47B30)", big: false },
  { emoji: "🍽️", gradient: "linear-gradient(135deg, #3D2B1A, #6B4528)", big: true },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6" style={{ background: "#3D2B1A" }}>
      <div className="max-w-4xl mx-auto">
        <p className="section-tag" style={{ color: "#F0C98A" }}>
          Nazar Dalo
        </p>
        <h2 className="font-playfair text-4xl md:text-5xl font-bold leading-tight mb-4 text-white">
          Cafe ki Jhalkiyaan
        </h2>
        <p className="text-white/60 font-light leading-relaxed text-base mb-10">
          Khana, chai aur woh pal jo yaad rehte hain.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-3">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className={`rounded-2xl flex items-center justify-center text-5xl transition-transform duration-200 hover:scale-[1.02] cursor-pointer ${
                item.big ? "col-span-2" : "col-span-1"
              }`}
              style={{
                background: item.gradient,
                aspectRatio: item.big ? "2/1" : "1/1",
                fontSize: item.big ? "64px" : "48px",
              }}
            >
              {item.emoji}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
