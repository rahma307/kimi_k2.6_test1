import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const LogoSVG: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 256 256" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
  </svg>
);

const NAV_ITEMS = [
  { label: 'Device', path: '/device' },
  { label: 'Real Stories', path: '/stories' },
  { label: 'Science', path: '/science' },
  { label: 'Plans', path: '/plans' },
  { label: 'Reach Us', path: '/contact' },
];

export const Navigation: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  const isHome = location.pathname === '/';

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-4 transition-all duration-500 ${scrolled && !isHome ? 'bg-black/40 backdrop-blur-md' : ''}`}>
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Link to="/" className="flex items-center">
            <LogoSVG />
          </Link>

          <nav className="hidden md:flex items-center liquid-glass rounded-full px-2 py-1.5 gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium px-4 py-2 rounded-full transition-colors ${location.pathname === item.path ? 'text-white bg-white/10' : 'text-white/70 hover:text-white'}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link to="/reserve" className="hidden md:flex items-center gap-2 liquid-glass rounded-full px-5 py-2.5 hover:bg-white/5 transition-colors">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white text-sm font-medium">Reserve Yours</span>
          </Link>

          <button onClick={() => setMobileOpen(true)} className="md:hidden liquid-glass rounded-full w-12 h-12 flex flex-col items-center justify-center gap-1.5">
            <span className="w-5 h-[1.5px] bg-white" />
            <span className="w-3.5 h-[1.5px] bg-white" />
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 z-[55] flex flex-col items-center justify-center transition-all duration-500 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} style={{ backgroundColor: '#0a0a0a' }}>
        <button onClick={() => setMobileOpen(false)} className="absolute top-6 right-6 liquid-glass rounded-full w-12 h-12 flex items-center justify-center" style={{ transition: 'all 0.5s cubic-bezier(0.77, 0, 0.18, 1)', transform: mobileOpen ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0.8)', opacity: mobileOpen ? 1 : 0 }}>
          <div className="relative w-5 h-5">
            <span className="absolute top-1/2 left-0 w-full h-[1.5px] bg-white transform -translate-y-1/2 rotate-45" />
            <span className="absolute top-1/2 left-0 w-full h-[1.5px] bg-white transform -translate-y-1/2 -rotate-45" />
          </div>
        </button>

        <nav className="flex flex-col items-center gap-6">
          <Link to="/" className="text-white/90 font-medium text-3xl sm:text-4xl hover:text-white transition-colors" style={{ transition: 'all 0.5s cubic-bezier(0.77, 0, 0.18, 1)', transitionDelay: mobileOpen ? '100ms' : '0ms', transform: mobileOpen ? 'translateY(0)' : 'translateY(24px)', opacity: mobileOpen ? 1 : 0 }}>Home</Link>
          {NAV_ITEMS.map((item, i) => (
            <Link key={item.path} to={item.path} className="text-white/90 font-medium text-3xl sm:text-4xl hover:text-white transition-colors" style={{ transition: 'all 0.5s cubic-bezier(0.77, 0, 0.18, 1)', transitionDelay: mobileOpen ? `${160 + i * 60}ms` : '0ms', transform: mobileOpen ? 'translateY(0)' : 'translateY(24px)', opacity: mobileOpen ? 1 : 0 }}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link to="/reserve" className="absolute bottom-12 liquid-glass rounded-full px-6 py-3 flex items-center gap-2" style={{ transition: 'all 0.5s cubic-bezier(0.77, 0, 0.18, 1)', transitionDelay: mobileOpen ? `${160 + NAV_ITEMS.length * 60}ms` : '0ms', transform: mobileOpen ? 'translateY(0)' : 'translateY(24px)', opacity: mobileOpen ? 1 : 0 }}>
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-white text-sm font-medium">Reserve Yours</span>
        </Link>
      </div>
    </>
  );
};