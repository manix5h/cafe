import { useState } from "react";
import { menuData } from "../data/menuData";

const tabs = [
  { key: "chai", label: "Chai & Drinks" },
  { key: "fastfood", label: "Fast Food" },
  { key: "snacks", label: "Snacks" },
];

function MenuCard({ item }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-chai-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
      style={{ boxShadow: "0 2px 8px rgba(196,123,48,0.06)" }}>
      <span className="text-4xl mb-3 block">{item.emoji}</span>
      <h3 className="font-playfair text-lg font-bold text-smoke">{item.name}</h3>
      <p className="text-sm text-chai-500 mt-1.5 mb-4 leading-relaxed font-light">
        {item.desc}
      </p>
      <div className="flex items-center justify-between">
        <span className="font-playfair text-lg font-bold text-chai-700">
          {item.price}
        </span>
        {item.badge && (
          <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-medium">
            {item.badge}
          </span>
        )}
      </div>
    </div>
  );
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState("chai");

  return (
    <section id="menu" className="py-24 px-6 bg-chai-50">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="section-tag">Hamara Menu</p>
        <h2 className="section-title">Kya khana chahenge aaj?</h2>
        <p className="section-sub max-w-md mx-auto">
          Chai ho ya fast food — har cheez banate hain taazgi aur pyaar se.
        </p>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mt-7">
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium border-2 transition-all duration-200 cursor-pointer ${
                activeTab === key
                  ? "bg-chai-400 border-chai-400 text-white"
                  : "bg-transparent border-chai-200 text-chai-600 hover:border-chai-400"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
        {menuData[activeTab].map((item) => (
          <MenuCard key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}
