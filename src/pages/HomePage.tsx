import React from 'react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { ScrollReveal } from '../components/ScrollReveal';

const FEATURES = [
  {
    title: 'Continuous Monitoring',
    desc: '24/7 heart rate, SpO2, and stress tracking with medical-grade precision.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    title: 'Sleep Architecture',
    desc: 'Deep analysis of REM, light, and deep sleep phases with personalized insights.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
      </svg>
    ),
  },
  {
    title: 'Activity Intelligence',
    desc: 'AI-powered coaching that adapts to your fitness level and recovery status.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'Bio-Response',
    desc: 'Real-time stress detection with guided breathing and mindfulness prompts.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
];

const TESTIMONIALS = [
  {
    quote: "Measured changed how I understand my body. The sleep insights alone were worth it.",
    author: "Sarah Chen",
    role: "Marathon Runner",
  },
  {
    quote: "As a physician, I appreciate the clinical-grade accuracy. This is the future of preventive care.",
    author: "Dr. James Wright",
    role: "Cardiologist",
  },
  {
    quote: "The stress detection caught my burnout before I did. Truly life-changing technology.",
    author: "Maya Patel",
    role: "Startup Founder",
  },
];

export const HomePage: React.FC = () => {
  return (
    <div className="bg-[#0a0a0a]">
      <HeroSection />

      <section className="py-24 sm:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-20">
              <span className="text-green-400 text-sm font-medium tracking-wider uppercase">Features</span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl text-white mt-4 leading-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Everything that<br />matters
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, i) => (
              <ScrollReveal key={feature.title} delay={i * 100}>
                <div className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all duration-500">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/60 group-hover:text-green-400 group-hover:bg-green-400/10 transition-all duration-500 mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-white font-medium text-lg mb-3">{feature.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 px-4 sm:px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-b from-white/5 to-transparent">
                  <img src="https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&auto=format&fit=crop&q=80" alt="Measured Device" className="w-full h-full object-cover opacity-80" />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-full bg-green-400/10 blur-3xl" />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div>
                <span className="text-green-400 text-sm font-medium tracking-wider uppercase">The Device</span>
                <h2 className="text-4xl sm:text-5xl text-white mt-4 mb-8 leading-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
                  Designed for<br />your wrist
                </h2>
                <div className="space-y-6">
                  {[
                    { label: 'Weight', value: '34g' },
                    { label: 'Battery', value: '14 days' },
                    { label: 'Water Resistance', value: '5 ATM' },
                    { label: 'Display', value: 'AMOLED 1.4"' },
                  ].map((spec) => (
                    <div key={spec.label} className="flex items-center justify-between py-4 border-b border-white/5">
                      <span className="text-white/40 text-sm">{spec.label}</span>
                      <span className="text-white font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
                <Link to="/device" className="inline-flex items-center gap-2 mt-10 text-white font-medium group">
                  Explore the device
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                  </svg>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-20">
              <span className="text-green-400 text-sm font-medium tracking-wider uppercase">Real Stories</span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl text-white mt-4 leading-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Lives transformed
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <ScrollReveal key={t.author} delay={i * 150}>
                <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-500">
                  <svg className="w-8 h-8 text-green-400/30 mb-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-white/70 text-lg leading-relaxed mb-8 font-light">"{t.quote}"</p>
                  <div>
                    <p className="text-white font-medium">{t.author}</p>
                    <p className="text-white/40 text-sm">{t.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 px-4 sm:px-6 bg-[#050505]">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="text-4xl sm:text-5xl md:text-7xl text-white mb-8 leading-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Ready to be<br />measured?
            </h2>
            <p className="text-white/40 text-lg mb-12 max-w-xl mx-auto">
              Join thousands who have already taken control of their health journey.
            </p>
            <Link to="/reserve" className="inline-flex items-center gap-3 liquid-glass rounded-full px-8 py-4 text-white font-medium hover:bg-white/5 transition-all duration-300">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Reserve Yours — $299
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};