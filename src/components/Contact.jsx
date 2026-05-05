import { useState } from "react";

const info = [
  { icon: "📍", label: "Pata", value: "Bundi, Rajasthan" },
  { icon: "🕐", label: "Khulne ka samay", value: "Subah 10 baje – Raat 12 baje" },
  { icon: "📞", label: "Phone", value: "+91 91660 50611" },
  { icon: "📱", label: "Instagram", value: "@mamabhanjicafe" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", contact: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", contact: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 px-6 bg-chai-50">
      <div className="max-w-4xl mx-auto">
        <p className="section-tag">Milte Hain</p>
        <h2 className="section-title">Aaiye, baat karte hain</h2>

        <div className="grid md:grid-cols-2 gap-16 mt-10 items-start">
          {/* Info */}
          <div className="space-y-7">
            {info.map(({ icon, label, value }) => (
              <div key={label} className="flex gap-4 items-start">
                <div className="w-11 h-11 bg-chai-200 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                  {icon}
                </div>

                <a href="https://www.instagram.com/mamabhanjicafe">
                <div>
                  <p className="text-xs uppercase tracking-widest text-chai-500 mb-1">
                    {label}
                  </p>
                  <p className="text-sm font-medium text-smoke">{value}</p>
                </div>
                </a>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Aapka naam"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full px-4 py-3.5 border-2 border-chai-200 focus:border-chai-400 rounded-xl text-sm text-smoke bg-white outline-none transition-colors font-dm"
            />
            <input
              type="text"
              placeholder="Phone ya Email"
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
              required
              className="w-full px-4 py-3.5 border-2 border-chai-200 focus:border-chai-400 rounded-xl text-sm text-smoke bg-white outline-none transition-colors font-dm"
            />
            <textarea
              placeholder="Koi baat ya feedback..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={4}
              className="w-full px-4 py-3.5 border-2 border-chai-200 focus:border-chai-400 rounded-xl text-sm text-smoke bg-white outline-none transition-colors resize-none font-dm"
            />
            <button type="submit" className="btn-primary self-start">
              {sent ? "Bheji gayi! ✓" : "Bhejo"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
