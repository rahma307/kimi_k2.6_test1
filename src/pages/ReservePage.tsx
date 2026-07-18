import React, { useState } from 'react';
import { ScrollReveal } from '../components/ScrollReveal';

const COLORS = [
  { name: 'Midnight Black', value: '#0a0a0a', border: '#333' },
  { name: 'Titanium Silver', value: '#c0c0c0', border: '#999' },
  { name: 'Rose Gold', value: '#b76e79', border: '#a05a65' },
];

const STRAPS = [
  { name: 'Sport Silicone', price: 0 },
  { name: 'Woven Nylon', price: 29 },
  { name: 'Leather', price: 49 },
  { name: 'Titanium Link', price: 149 },
];

export const ReservePage: React.FC = () => {
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [selectedStrap, setSelectedStrap] = useState(STRAPS[0]);
  const [quantity, setQuantity] = useState(1);

  const basePrice = 299;
  const total = (basePrice + selectedStrap.price) * quantity;

  return (
    <div className="bg-measured-dark min-h-screen pt-24 pb-16">
      <section className="px-4 sm:px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-20">
              <span className="text-green-400 text-sm font-medium tracking-wider uppercase">Reserve</span>
              <h1 className="text-5xl sm:text-6xl md:text-8xl font-instrument text-white mt-4 leading-[0.9]">
                Reserve<br />yours
              </h1>
              <p className="text-white/40 text-lg mt-8 max-w-2xl mx-auto">
                Pre-order now and be among the first to experience the future of health tracking. Shipping Q2 2026.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
            {/* Product Visual */}
            <ScrollReveal>
              <div className="sticky top-32">
                <div className="aspect-square rounded-3xl bg-gradient-to-b from-white/5 to-transparent flex items-center justify-center relative overflow-hidden">
                  <div 
                    className="w-48 h-64 rounded-3xl shadow-2xl transition-all duration-500"
                    style={{ 
                      backgroundColor: selectedColor.value,
                      boxShadow: `0 0 60px ${selectedColor.value}40`,
                      border: `1px solid ${selectedColor.border}`
                    }}
                  />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="liquid-glass rounded-full px-4 py-2 inline-flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-white/80 text-sm">Limited First Batch</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Options */}
            <ScrollReveal delay={200}>
              <div className="space-y-8">
                {/* Color */}
                <div>
                  <h3 className="text-white font-medium mb-4">Case Color — {selectedColor.name}</h3>
                  <div className="flex gap-3">
                    {COLORS.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                          selectedColor.name === color.name ? 'border-white scale-110' : 'border-transparent hover:border-white/30'
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Strap */}
                <div>
                  <h3 className="text-white font-medium mb-4">Strap</h3>
                  <div className="space-y-2">
                    {STRAPS.map((strap) => (
                      <button
                        key={strap.name}
                        onClick={() => setSelectedStrap(strap)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                          selectedStrap.name === strap.name
                            ? 'border-green-400/30 bg-green-400/5'
                            : 'border-white/5 hover:border-white/10 bg-white/[0.02]'
                        }`}
                      >
                        <span className="text-white text-sm">{strap.name}</span>
                        <span className="text-white/40 text-sm">{strap.price === 0 ? 'Included' : `+$${strap.price}`}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <h3 className="text-white font-medium mb-4">Quantity</h3>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-white hover:bg-white/5"
                    >
                      -
                    </button>
                    <span className="text-white font-medium w-8 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(5, quantity + 1))}
                      className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-white hover:bg-white/5"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Total */}
                <div className="pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-white/40">Total</span>
                    <span className="text-3xl font-instrument text-white">${total}</span>
                  </div>
                  <button className="w-full py-4 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-all duration-300">
                    Reserve Now — ${total}
                  </button>
                  <p className="text-white/20 text-xs text-center mt-4">
                    Free shipping. 30-day returns. 2-year warranty.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};