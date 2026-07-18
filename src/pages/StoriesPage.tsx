import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';

const STORIES = [
  {
    name: 'Sarah Chen',
    role: 'Marathon Runner',
    location: 'San Francisco, CA',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop&q=80',
    quote: 'Measured caught my arrhythmia during a long run. My doctor said early detection probably saved my life. I wear it every single day now.',
    metric: '47 BPM',
    metricLabel: 'Resting Heart Rate',
    duration: '2 years',
  },
  {
    name: 'Dr. James Wright',
    role: 'Cardiologist',
    location: 'Boston, MA',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80',
    quote: 'As a physician, I recommend Measured to my patients. The clinical-grade accuracy and continuous monitoring provide data I actually trust.',
    metric: '98%',
    metricLabel: 'Accuracy vs. Holter',
    duration: '18 months',
  },
  {
    name: 'Maya Patel',
    role: 'Startup Founder',
    location: 'New York, NY',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    quote: 'The stress detection caught my burnout before I recognized it myself. The guided breathing exercises are now part of my daily routine.',
    metric: '-32%',
    metricLabel: 'Stress Reduction',
    duration: '1 year',
  },
  {
    name: 'Marcus Johnson',
    role: 'Triathlete',
    location: 'Austin, TX',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    quote: 'Training load balance and recovery scores changed how I periodize my training. I have never felt stronger or more prepared for race day.',
    metric: '14h',
    metricLabel: 'Avg. Recovery Score',
    duration: '3 years',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Yoga Instructor',
    location: 'Miami, FL',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    quote: 'The sleep architecture insights helped me understand why I was waking up tired. Now I optimize my evening routine based on actual data.',
    metric: '8.2h',
    metricLabel: 'Avg. Sleep Duration',
    duration: '1.5 years',
  },
  {
    name: 'David Kim',
    role: 'Software Engineer',
    location: 'Seattle, WA',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    quote: 'I was skeptical about wearables until Measured. The HRV trends helped me identify that I was overtraining and under-recovering.',
    metric: '62ms',
    metricLabel: 'HRV Baseline',
    duration: '8 months',
  },
];

export const StoriesPage: React.FC = () => {
  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-24 pb-16">
      <section className="px-4 sm:px-6 mb-20">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-20">
              <span className="text-green-400 text-sm font-medium tracking-wider uppercase">Real Stories</span>
              <h1 className="text-5xl sm:text-6xl md:text-8xl text-white mt-4 leading-[0.9]" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Lives<br />measured
              </h1>
              <p className="text-white/40 text-lg mt-8 max-w-2xl mx-auto">
                Real people, real data, real transformations. Discover how Measured is changing lives around the world.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {STORIES.map((story, i) => (
              <ScrollReveal key={story.name} delay={i * 100}>
                <div className="group rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 overflow-hidden transition-all duration-500">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={story.image} alt={story.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-white font-medium">{story.name}</h3>
                        <p className="text-white/40 text-sm">{story.role} · {story.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-green-400 text-2xl" style={{ fontFamily: "'Instrument Serif', serif" }}>{story.metric}</p>
                        <p className="text-white/30 text-xs">{story.metricLabel}</p>
                      </div>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed mb-4">"{story.quote}"</p>
                    <p className="text-white/20 text-xs">Measured user for {story.duration}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};