const pills = [
  "Taaza Samaan",
  "Ghar Jaisa Swad",
  "Masaledar Chai",
  "Desi Fast Food",
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Image placeholder */}
        <div
          className="rounded-2xl flex items-center justify-center text-8xl relative overflow-hidden"
          style={{
            height: 380,
            background: "linear-gradient(135deg, #F0C98A, #C47B30)",
          }}
        >
          ☕
          <div
            className="absolute rounded-full opacity-15"
            style={{
              width: 120,
              height: 120,
              background: "#8B5210",
              bottom: -30,
              right: -30,
            }}
          />
        </div>

        {/* Text */}
        <div>
          <p className="section-tag">Hamari Kahani</p>
          <h2 className="section-title">
            Pyaar se banaya,
            <br />
            dil se khilaya
          </h2>
          <p className="section-sub">
            Mama Banji Cafe ek chhoti si sapno ki dukaan hai — jahan chai ki
            khushboo aur desi fast food ka swad milke ek anokha anubhav deta
            hai. Hum vishwaas karte hain ki achha khana sirf pet nahi, dil bhi
            bharta hai.
          </p>
          <p className="section-sub mt-3">
            Bundi ke dil mein, apno ke saath — yahi hai Mama Banji ka vaada.
          </p>

          {/* Pills */}
          <div className="flex flex-wrap gap-3 mt-6">
            {pills.map((pill) => (
              <span
                key={pill}
                className="bg-chai-50 border border-chai-200 text-chai-700 text-sm font-medium px-4 py-2 rounded-full"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
