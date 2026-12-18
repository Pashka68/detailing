import React, { useEffect, useState } from 'react';
import { Menu, Phone, X, MapPin } from 'lucide-react';
import { STUDIO_INFO } from '../data/detailingData';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Услуги', href: '#services' },
  { label: 'До / После', href: '#before-after' },
  { label: 'Калькулятор', href: '#calculator' },
  { label: 'Проекты', href: '#portfolio' },
  { label: 'Контакты', href: '#location' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0B0D]/88 backdrop-blur-xl border-b border-white/[0.08] py-3'
          : 'bg-gradient-to-b from-[#0A0B0D]/90 via-[#0A0B0D]/55 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#top" className="group flex items-center gap-3 focus:outline-none">
            <div className="relative w-9 h-9 rounded-lg bg-[#14171C] border border-white/15 flex items-center justify-center overflow-hidden group-hover:border-[#D48B44]/60 transition-colors">
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D48B44] to-transparent" />
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
                <path
                  d="M4 17L9 6H19L16.5 11H11.5L9.5 15H17.5L15.5 19H4V17Z"
                  fill="currentColor"
                />
                <path d="M19 6L21 10L17.5 11L19 6Z" fill="#D48B44" />
              </svg>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-display text-base sm:text-lg font-semibold tracking-[0.14em] text-white">
                  {STUDIO_INFO.brand}
                </span>
                <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.18em] uppercase px-1.5 py-0.5 rounded bg-[#D48B44]/15 text-[#E7A460] border border-[#D48B44]/30">
                  МИНСК
                </span>
              </div>
              <span className="text-[11px] text-[#9AA1AA] tracking-wide leading-none mt-0.5">
                Детейлинг-ателье
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.03] border border-white/[0.07] px-2 py-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-[#C5CCD4] hover:text-white rounded-full hover:bg-white/[0.06] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={STUDIO_INFO.phoneHref}
              className="group flex flex-col items-end text-right"
            >
              <span className="font-mono text-sm font-medium text-white group-hover:text-[#E7A460] transition-colors">
                {STUDIO_INFO.phoneDisplay}
              </span>
              <span className="text-[11px] text-[#8E96A0] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#D48B44]" />
                ул. Тимирязева, 65Б
              </span>
            </a>

            <button
              onClick={onOpenBooking}
              className="cursor-pointer px-5 py-2.5 rounded-lg bg-[#D48B44] hover:bg-[#E7A460] text-[#0A0B0D] text-sm font-semibold tracking-wide transition-all duration-200 shadow-[0_0_24px_rgba(212,139,68,0.22)] hover:shadow-[0_0_32px_rgba(212,139,68,0.38)]"
            >
              Записаться
            </button>
          </div>

          {/* Mobile Buttons */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={STUDIO_INFO.phoneHref}
              aria-label="Позвонить в студию"
              className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#E7A460]"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Открыть меню"
              className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-white"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0D0F12]/98 backdrop-blur-2xl mt-3">
          <div className="px-4 py-5 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-lg text-base font-medium text-[#E0E4E8] hover:bg-white/[0.05] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-white/[0.08] space-y-3">
              <div className="px-4 text-xs text-[#9AA1AA] space-y-1">
                <p className="font-mono text-sm text-white">
                  {STUDIO_INFO.phoneDisplay}
                </p>
                <p>{STUDIO_INFO.address} • {STUDIO_INFO.hours}</p>
              </div>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 rounded-lg bg-[#D48B44] text-[#0A0B0D] font-semibold text-sm tracking-wide"
              >
                Записаться на осмотр авто
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
