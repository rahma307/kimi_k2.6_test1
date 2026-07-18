import React, { useState } from 'react';
import { ScrollReveal } from '../components/ScrollReveal';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-measured-dark min-h-screen pt-24 pb-16">
      <section className="px-4 sm:px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-20">
              <span className="text-green-400 text-sm font-medium tracking-wider uppercase">Reach Us</span>
              <h1 className="text-5xl sm:text-6xl md:text-8xl font-instrument text-white mt-4 leading-[0.9]">
                Let's<br />connect
              </h1>
              <p className="text-white/40 text-lg mt-8 max-w-2xl mx-auto">
                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
            <ScrollReveal>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white/60 text-sm mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-green-400/50 transition-colors"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-sm mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-green-400/50 transition-colors"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-sm mb-2">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-green-400/50 transition-colors"
                    required
                  >
                    <option value="" className="bg-measured-dark">Select a subject</option>
                    <option value="general" className="bg-measured-dark">General Inquiry</option>
                    <option value="support" className="bg-measured-dark">Technical Support</option>
                    <option value="business" className="bg-measured-dark">Business Partnership</option>
                    <option value="press" className="bg-measured-dark">Press & Media</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/60 text-sm mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-green-400/50 transition-colors resize-none"
                    placeholder="Tell us what's on your mind..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-all duration-300"
                >
                  {submitted ? 'Message Sent!' : 'Send Message'}
                </button>
              </form>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="space-y-8">
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-white font-medium mb-2">Email</h3>
                  <p className="text-white/40 text-sm">hello@measured.health</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-white font-medium mb-2">Phone</h3>
                  <p className="text-white/40 text-sm">+1 (555) 123-4567</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-white font-medium mb-2">Office</h3>
                  <p className="text-white/40 text-sm">350 Mission Street<br />San Francisco, CA 94105</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-white font-medium mb-2">Support Hours</h3>
                  <p className="text-white/40 text-sm">Monday – Friday<br />9:00 AM – 6:00 PM PST</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};