import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';

const SPECS = [
  { category: 'Dimensions', items: [
    { label: 'Case Size', value: '44mm × 38mm × 10.7mm' },
    { label: 'Weight', value: '34g (without strap)' },
    { label: 'Strap Width', value: '22mm' },
  ]},
  { category: 'Display', items: [
    { label: 'Type', value: 'AMOLED Always-On' },
    { label: 'Size', value: '1.4 inches' },
    { label: 'Resolution', value: '466 × 466 pixels' },
    { label: 'Brightness', value: '2000 nits peak' },
  ]},
  { category: 'Sensors', items: [
    { label: 'Heart Rate', value: 'PPG optical sensor' },
    { label: 'SpO2', value: 'Pulse oximeter' },
    { label: 'Temperature', value: 'Skin temperature' },
    { label: 'Motion', value: '6-axis accelerometer + gyroscope' },
    { label: 'GPS', value: 'Dual-band GNSS' },
  ]},
  { category: 'Battery & Power', items: [
    { label: 'Capacity', value: '450 mAh' },
    { label: 'Typical Use', value: 'Up to 14 days' },
    { label: 'GPS Mode', value: 'Up to 30 hours' },
    { label: 'Charging', value: 'Magnetic, 0-100% in 90 min' },
  ]},
  { category: 'Connectivity', items: [
    { label: 'Bluetooth', value: '5.3 LE' },
    { label: 'Wi-Fi', value: '802.11 b/g/n' },
    { label: 'NFC', value: 'Contactless payments' },
  ]},
  { category: 'Durability', items: [
    { label: 'Water Resistance', value: '5 ATM (50 meters)' },
    { label: 'Operating Temp', value: '-20°C to 45°C' },
    { label: 'Case Material', value: 'Grade 5 Titanium' },
    { label: 'Crystal', value: 'Sapphire glass' },
  ]},
];

const FEATURES = [
  {
    title: 'Clinical-Grade Heart Monitoring',
    desc: 'Continuous PPG sensor with AFib detection, resting heart rate trends, and heart rate variability (HRV) analysis. FDA-cleared algorithms.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop&q=80',
  },
  {
    title: 'Advanced Sleep Architecture',
    desc: 'Tracks REM, light, deep, and awake stages with sleep score, sleep consistency metrics, and personalized sleep coaching recommendations.',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&auto=format&fit=crop&q=80',
  },
  {
    title: 'Stress & Recovery Intelligence',
    desc: 'Real-time stress detection using HRV and skin temperature. Guided breathing exercises and recovery recommendations based on your baseline.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop&q=80',
  },
  {
    title: 'Activity & Fitness Coaching',
    desc: 'AI-powered workout detection for 100+ activities. VO2 max estimation, training load balance, and adaptive daily readiness scores.',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&auto=format&fit=crop&q=80',
  },
];

export const DevicePage: React.FC = () => {
  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-24 pb-16">
      <section className="px-4 sm:px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-green-400 text-sm font-medium tracking-wider uppercase">The Device</span>
              <h1 className="text-5xl sm:text-6xl md:text-8xl text-white mt-4 leading-[0.9]" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Measured<br />One
              </h1>
              <p className="text-white/40 text-lg mt-8 max-w-2xl mx-auto">
                The most advanced health wearable ever created. Precision sensors, clinical-grade accuracy, and a design that disappears on your wrist.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=1200&auto=format&fit=crop&q=80" alt="Measured Device" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex flex-wrap gap-4">
                  {['Titanium', 'Sapphire', '14-Day Battery', '5 ATM'].map((tag) => (
                    <span key={tag} className="liquid-glass rounded-full px-4 py-2 text-white/80 text-sm">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-4 sm:px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl text-white mb-16 text-center" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Built for your health
            </h2>
          </ScrollReveal>

          <div className="space-y-24">
            {FEATURES.map((feature, i) => (
              <ScrollReveal key={feature.title} delay={100}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                      <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                    <h3 className="text-2xl sm:text-3xl text-white mb-4" style={{ fontFamily: "'Instrument Serif', serif" }}>{feature.title}</h3>
                    <p className="text-white/40 leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 mb-24">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl text-white mb-16 text-center" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Technical Specifications
            </h2>
          </ScrollReveal>

          <div className="space-y-12">
            {SPECS.map((section) => (
              <ScrollReveal key={section.category}>
                <div className="border border-white/5 rounded-2xl overflow-hidden">
                  <div className="px-6 py-4 bg-white/[0.02] border-b border-white/5">
                    <h3 className="text-white font-medium">{section.category}</h3>
                  </div>
                  <div className="divide-y divide-white/5">
                    {section.items.map((item) => (
                      <div key={item.label} className="px-6 py-4 flex items-center justify-between">
                        <span className="text-white/40 text-sm">{item.label}</span>
                        <span className="text-white text-sm font-medium">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="text-4xl sm:text-5xl text-white mb-8" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Own the future of health
            </h2>
            <button className="inline-flex items-center gap-3 liquid-glass rounded-full px-8 py-4 text-white font-medium hover:bg-white/5 transition-all duration-300">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Pre-order for $299
            </button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};