import React, { useState, useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import { Volume2, VolumeX, Menu, X, Shield, Lock } from 'lucide-react';
import { AureonLogo } from './brand/AureonLogo';

export const Navbar: React.FC = () => {
  const { route, navigate, openTestDriveModal, audioActive, toggleAudio } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('aureon_admin_authenticated') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleAuthChange = () => {
      try {
        setIsAdmin(sessionStorage.getItem('aureon_admin_authenticated') === 'true');
      } catch {
        setIsAdmin(false);
      }
    };
    window.addEventListener('aureon-auth-change', handleAuthChange);
    return () => window.removeEventListener('aureon-auth-change', handleAuthChange);
  }, []);

  const navLinks = [
    { label: 'Collection', path: '/collection', isStaff: false },
    { label: 'Philosophy', path: '/about', isStaff: false },
    { label: 'Showrooms', path: '/contact', isStaff: false },
    ...(isAdmin ? [{ label: 'Inventory Desk', path: '/admin', isStaff: true }] : [])
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#090909]/85 backdrop-blur-md border-b border-white/[0.08] py-3.5'
            : 'bg-gradient-to-b from-black/80 via-black/30 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (Single text element with custom aerodynamic vector emblem) */}
          <button
            onClick={() => {
              navigate('/');
              setMobileMenuOpen(false);
            }}
            className="text-left group cursor-pointer focus:outline-none"
          >
            <AureonLogo variant="primary" size="sm" showTagline={false} />
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] font-medium text-[#929292]">
            {navLinks.map((item) => {
              const isActive = route.path === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`hover:text-[#F5F3EF] transition-colors py-1 relative whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    isActive ? 'text-[#F5F3EF]' : ''
                  }`}
                >
                  {item.isStaff && <Lock className="w-3 h-3 text-[#B49A75]" />}
                  <span>{item.label}</span>
                  {item.isStaff && (
                    <span className="text-[9px] px-1.5 py-0.5 bg-[#B49A75]/20 text-[#B49A75] border border-[#B49A75]/40 rounded-xs font-mono">
                      STAFF
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#B49A75]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Audio Toggle & Primary CTA Button */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              data-audio-toggle="true"
              onClick={toggleAudio}
              title={audioActive ? 'Mute cinematic soundtrack' : 'Enable ambient soundtrack'}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                audioActive
                  ? 'border-[#B49A75]/60 bg-[#B49A75]/15 text-[#B49A75]'
                  : 'border-white/[0.12] bg-white/[0.03] text-[#929292] hover:text-[#F5F3EF] hover:border-white/[0.25]'
              }`}
              aria-label="Toggle cinematic audio"
            >
              {audioActive ? (
                <Volume2 className="w-3.5 h-3.5 text-[#B49A75] animate-pulse shrink-0" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="hidden lg:inline text-[10px] font-mono uppercase tracking-wider">
                {audioActive ? 'Audio On' : 'Audio'}
              </span>
            </button>

            <button
              onClick={() => openTestDriveModal()}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#090909] bg-[#B49A75] hover:bg-[#c5ad8b] transition-all duration-300 shadow-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              Book a Test Drive
            </button>

            {/* Mobile menu hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#F5F3EF] hover:text-[#B49A75] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#090909]/98 backdrop-blur-2xl md:hidden flex flex-col justify-between pt-28 pb-12 px-8 border-b border-white/[0.08]">
          <div className="flex flex-col gap-6">
            <div className="text-[11px] uppercase tracking-[0.25em] text-[#B49A75] mb-2 font-mono">
              Showroom Directory
            </div>
            {navLinks.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setMobileMenuOpen(false);
                }}
                className={`text-2xl text-left font-serif font-normal transition-colors ${
                  route.path === item.path ? 'text-[#B49A75]' : 'text-[#F5F3EF] hover:text-[#B49A75]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                navigate('/');
                setMobileMenuOpen(false);
              }}
              className="text-2xl text-left font-serif text-[#929292] hover:text-[#F5F3EF]"
            >
              Homepage Reveal
            </button>
          </div>

          <div className="flex flex-col gap-4 pt-6 border-t border-white/[0.08]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openTestDriveModal();
              }}
              className="w-full py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] bg-[#B49A75] text-[#090909]"
            >
              Book a Test Drive
            </button>
            <div className="flex items-center justify-between text-xs text-[#929292] pt-2">
              <span>Tunis · Sousse</span>
              <span className="flex items-center gap-1.5 text-[#B49A75]">
                <Shield className="w-3.5 h-3.5" /> Verified Atelier
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
