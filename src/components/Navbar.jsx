import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-chai-50/95 backdrop-blur-md border-b border-chai-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="font-playfair text-xl font-bold text-chai-700">
          Mama <span className="text-chai-400">Bhanji</span>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-8 list-none">
          {["about", "menu", "gallery", "contact"].map((item) => (
            <li key={item}>
              <button
                onClick={() => scrollTo(item)}
                className="text-sm font-medium text-chai-600 hover:text-chai-400 capitalize transition-colors duration-200 bg-transparent border-none cursor-pointer"
              >
                {item === "about"
                  ? "Hamare Baare Mein"
                  : item === "menu"
                  ? "Menu"
                  : item === "gallery"
                  ? "Gallery"
                  : "Contact"}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollTo("contact")}
            className="btn-primary text-sm py-2 px-5 hidden md:block"
          >
            Aaiye Milte Hain
          </button>
          <button
            className="md:hidden text-chai-600 text-2xl bg-transparent border-none cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-chai-50 border-t border-chai-200 px-6 py-4 flex flex-col gap-4">
          {[
            { id: "about", label: "Hamare Baare Mein" },
            { id: "menu", label: "Menu" },
            { id: "gallery", label: "Gallery" },
            { id: "contact", label: "Contact" },
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-left text-sm font-medium text-chai-700 hover:text-chai-400 transition-colors bg-transparent border-none cursor-pointer"
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
