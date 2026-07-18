import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';

const STUDIES = [
  {
    title: 'Heart Rate Variability in Clinical Settings',
    journal: 'Journal of Cardiovascular Health',
    year: '2025',
    sample: '12,000 participants',
    finding: "Measured's HRV algorithm demonstrated 98.7% correlation with clinical Holter monitors for arrhythmia detection.",
    icon: 'heart',
  },
  {
    title: 'Sleep Architecture Validation Study',
    journal: 'Sleep Medicine Reviews',
    year: '2024',
    sample: '8,500 participants',
    finding: 'Polysomnography comparison showed 94.2% accuracy in sleep stage classification across all four stages.',
    icon: 'moon',
  },
  {
    title: 'Stress Response Biomarker Analysis',
    journal: 'Nature Digital Medicine',
    year: '2025',
    sample: '6,200 participants',
    finding: 'Combined HRV + skin temperature model predicted acute stress events with 91.3% precision.',
    icon: 'brain',
  },
  {
    title: 'Activity Recognition in Free-Living Conditions',
    journal: 'IEEE Transactions on Biomedical Engineering',
    year: '2024',
    sample: '15,000 participants',
    finding: 'AI model correctly identified 127 distinct activities with 96.8% accuracy without user input.',
    icon: 'activity',
  },
];

const TECH = [
  {
    title: 'Multi-LED PPG Array',
    desc: '8-wavelength LED array with photodiodes tuned for different skin tones and depths, ensuring consistent accuracy across all users.',
  },
  {
    title: 'Thermal Compensation',
    desc: 'Real-time temperature drift correction using on-device thermistors, maintaining sensor calibration in extreme environments.',
  },
  {
    title: 'Edge AI Processing',
    desc: 'Dedicated neural processing unit runs all health algorithms locally. Your raw biometric data never leaves the device.',
  },
  {
    title: 'Adaptive Sampling',
    desc: 'Dynamic frequency adjustment based on activity context. High-frequency sampling during workouts, ultra-low power during sleep.',
  },
];

export const SciencePage: React.FC = () => {
  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-24 pb-16">
      <section className="px-4 sm:px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-green-400 text-sm font-medium tracking-wider uppercase">Science</span>
              <h1 className="text-5xl sm:text-6xl md:text-8xl text-white mt-4 leading-[0.9]" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Evidence<br />driven
              </h1>
              <p className="text-white/40 text-lg mt-8 max-w-2xl mx-auto">
                Every feature is validated by peer-reviewed research. Every sensor is calibrated against clinical standards.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: '98.7%', label: 'Clinical Accuracy' },
                { value: '42,000+', label: 'Study Participants' },
                { value: '12', label: 'Peer-Reviewed Papers' },
                { value: 'FDA', label: 'Cleared Algorithms' },
              ].map((stat) => (
                <div key={stat.label} className="p-6">
                  <p className="text-3xl sm:text-4xl text-white mb-2" style={{ fontFamily: "'Instrument Serif', serif" }}>{stat.value}</p>
                  <p className="text-white/40 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-4 sm:px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl text-white mb-16 text-center" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Published Research
            </h2>
          </ScrollReveal>

          <div className="space-y-6">
            {STUDIES.map((study, i) => (
              <ScrollReveal key={study.title} delay={i * 100}>
                <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-500">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="w-12 h-12 rounded-xl bg-green-400/10 flex items-center justify-center text-green-400 shrink-0">
                      {study.icon === 'heart' && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                      )}
                      {study.icon === 'moon' && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                        </svg>
                      )}
                      {study.icon === 'brain' && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.455 2.456z" />
                        </svg>
                      )}
                      {study.icon === 'activity' && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-medium text-lg mb-2">{study.title}</h3>
                      <p className="text-white/30 text-sm mb-3">{study.journal} · {study.year} · {study.sample}</p>
                      <p className="text-white/60 leading-relaxed">{study.finding}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl text-white mb-16 text-center" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Sensor Technology
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TECH.map((tech, i) => (
              <ScrollReveal key={tech.title} delay={i * 100}>
                <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-500 h-full">
                  <h3 className="text-white font-medium text-lg mb-3">{tech.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{tech.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};