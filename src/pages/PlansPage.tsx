import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';

const PLANS = [
  {
    name: 'Essential',
    price: '$0',
    period: '/month',
    desc: 'Basic health tracking for everyone.',
    features: [
      'Heart rate monitoring',
      'Sleep tracking',
      'Step counting',
      'Basic app analytics',
      '7-day data history',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$9.99',
    period: '/month',
    desc: 'Advanced insights for serious health optimization.',
    features: [
      'Everything in Essential',
      'HRV analysis & stress scores',
      'Sleep architecture (REM/deep/light)',
      'Training load & recovery',
      'Guided breathing exercises',
      '30-day data history',
      'Export to Apple Health / Google Fit',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Medical',
    price: '$19.99',
    period: '/month',
    desc: 'Clinical-grade monitoring with physician integration.',
    features: [
      'Everything in Pro',
      'AFib & arrhythmia detection',
      'Shareable health reports',
      'Physician dashboard access',
      'Medication reminders',
      'Unlimited data history',
      'Priority support',
      'Family sharing (up to 5)',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
];

export const PlansPage: React.FC = () => {
  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-24 pb-16">
      <section className="px-4 sm:px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-20">
              <span className="text-green-400 text-sm font-medium tracking-wider uppercase">Plans</span>
              <h1 className="text-5xl sm:text-6xl md:text-8xl text-white mt-4 leading-[0.9]" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Choose your<br />measure
              </h1>
              <p className="text-white/40 text-lg mt-8 max-w-2xl mx-auto">
                From basic tracking to clinical-grade monitoring. Upgrade or downgrade anytime.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PLANS.map((plan, i) => (
              <ScrollReveal key={plan.name} delay={i * 150}>
                <div className={`relative rounded-2xl p-8 h-full flex flex-col ${plan.popular ? 'bg-white/[0.04] border-2 border-green-400/30' : 'bg-white/[0.02] border border-white/5 hover:border-white/10'} transition-all duration-500`}>
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-400 text-black text-xs font-bold px-4 py-1 rounded-full">
                      MOST POPULAR
                    </span>
                  )}
                  <div className="mb-8">
                    <h3 className="text-white font-medium text-xl mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-4xl text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>{plan.price}</span>
                      <span className="text-white/40 text-sm">{plan.period}</span>
                    </div>
                    <p className="text-white/40 text-sm">{plan.desc}</p>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-white/60 text-sm">
                        <svg className="w-5 h-5 text-green-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 rounded-full font-medium text-sm transition-all duration-300 ${plan.popular ? 'bg-white text-black hover:bg-white/90' : 'liquid-glass text-white hover:bg-white/5'}`}>
                    {plan.cta}
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};