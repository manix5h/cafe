export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(145deg, #FDF6EC 50%, #F5E6CC 100%)",
      }}
    >
      {/* Background circles */}
      <div
        className="absolute rounded-full opacity-10 pointer-events-none"
        style={{
          width: 600,
          height: 600,
          background: "#C47B30",
          top: -200,
          right: -150,
        }}
      />
      <div
        className="absolute rounded-full opacity-10 pointer-events-none"
        style={{
          width: 300,
          height: 300,
          background: "#4A6741",
          bottom: -100,
          left: -80,
        }}
      />

      <div className="text-center max-w-2xl relative z-10">
        {/* Badge */}
        <div className="inline-block bg-chai-200 text-chai-700 text-xs font-medium tracking-widest uppercase px-5 py-2 rounded-full mb-7">
          Bundi ki sabse pyaari jagah ☕
        </div>

        {/* Heading */}
        <h1 className="font-playfair font-black leading-tight text-smoke mb-5"
          style={{ fontSize: "clamp(48px, 8vw, 80px)" }}>
          Mama Banji
          <br />
          <span className="text-chai-400">Cafe & Tea Corner</span>
        </h1>

        {/* Subtitle */}
        <p className="text-chai-600 font-light text-lg leading-relaxed max-w-md mx-auto mb-9">
          Ghar jaisi chai, desi fast food aur pyaara mahaul — ek hi jagah.
          Har ghoonT mein mehnat ki khushboo.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="btn-primary" onClick={() => scrollTo("menu")}>
            Menu Dekho
          </button>
          <button className="btn-outline" onClick={() => scrollTo("about")}>
            Hamare Baare Mein
          </button>
        </div>

        {/* Stats */}
        <div className="flex gap-10 justify-center mt-14">
          {[
            { num: "6+", label: "Chai Varieties" },
            { num: "30+", label: "Menu Items" },
            { num: "500+", label: "Happy Customers" },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div className="font-playfair text-3xl font-bold text-chai-700">
                {num}
              </div>
              <div className="text-xs text-chai-500 tracking-wide mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
