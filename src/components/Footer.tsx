import React from 'react';
import { Link } from 'react-router-dom';

const LogoSVG: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 256 256" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
  </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] border-t border-white/5 py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <LogoSVG size={32} />
              <span className="text-xl font-medium text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>Measured</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed">
              Precision health tracking for the modern life. Every heartbeat, every step, every moment — measured.
            </p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">Product</h4>
            <ul className="space-y-3">
              <li><Link to="/device" className="text-white/40 hover:text-white text-sm transition-colors">Device</Link></li>
              <li><Link to="/plans" className="text-white/40 hover:text-white text-sm transition-colors">Plans</Link></li>
              <li><Link to="/science" className="text-white/40 hover:text-white text-sm transition-colors">Science</Link></li>
              <li><Link to="/stories" className="text-white/40 hover:text-white text-sm transition-colors">Real Stories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/contact" className="text-white/40 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-white/40 hover:text-white text-sm transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="text-white/40 hover:text-white text-sm transition-colors">Press</Link></li>
              <li><Link to="/contact" className="text-white/40 hover:text-white text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">&copy; 2026 Measured. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/30 hover:text-white text-xs transition-colors">Twitter</a>
            <a href="#" className="text-white/30 hover:text-white text-xs transition-colors">Instagram</a>
            <a href="#" className="text-white/30 hover:text-white text-xs transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};