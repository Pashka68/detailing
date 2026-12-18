import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, ChevronDown } from 'lucide-react';
import { STUDIO_INFO } from '../data/detailingData';

interface HeroProps {
  onOpenBooking: () => void;
}

const STUDIO_SPECS = [
  { value: '1 400+', label: 'Автомобилей защищено в Минске' },
  { value: '200 мкм', label: 'Оригинальный полиуретан XPEL / SunTek' },
  { value: 'до 10 лет', label: 'Официальная письменная гарантия' },
  { value: '4 бокса', label: 'Стерильная зона и свет Scangrip CRI 96+' },
];

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="top"
      className="relative min-h-[94vh] flex flex-col justify-between overflow-hidden bg-[#0A0B0D] pt-28 pb-0"
    >
      {/* Full-bleed studio photography */}
      <div className="absolute inset-0 z-0">
        <img
          src="./images/hero-car.jpg"
          alt="Детейлинг Porsche 911 GT3 в студии GRAFiT Минск"
          className="w-full h-full object-cover object-[64%_52%] sm:object-[60%_50%] scale-[1.02]"
        />
        {/* Calibrated editorial dark scrim for effortless text contrast without hiding the Porsche */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0B0D] via-[#0A0B0D]/78 to-[#0A0B0D]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-transparent to-[#0A0B0D]/55" />
        {/* Subtle copper ambient sheen */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_35%,rgba(212,139,68,0.14),transparent_55%)]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="max-w-2xl">
            {/* Minsk Studio Live Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/[0.05] backdrop-blur-md border border-white/[0.1] mb-7">
              <span className="relative flex h-2 w-2">
                <span className="animate-studio-pulse absolute inline-flex h-full w-full rounded-full bg-[#D48B44]" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E7A460]" />
              </span>
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#E5E8EC]">
                {STUDIO_INFO.address}
              </span>
              <span className="hidden sm:inline text-white/20">•</span>
              <span className="hidden sm:inline font-mono text-[11px] text-[#E7A460]">
                Свободные окна на этой неделе
              </span>
            </div>

            {/* Editorial Headline */}
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
              ДЕТЕЙЛИНГ-АТЕЛЬЕ{' '}
              <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F1DFC9] to-[#D48B44]">
                В МИНСКЕ
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-base sm:text-lg text-[#C4CBD3] leading-relaxed max-w-xl">
              Антигравийная оклейка полиуретаном <strong className="text-white font-semibold">XPEL и SunTek</strong>,
              восстановительная полировка под светом Scangrip и многослойная керамика <strong className="text-white font-semibold">9H</strong>.
              Безупречный глянец и защита кузова от сколов и зимних реагентов.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#calculator"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#D48B44] hover:bg-[#E7A460] text-[#0A0B0D] font-semibold text-sm sm:text-base transition-all duration-200 shadow-[0_14px_40px_-10px_rgba(212,139,68,0.5)]"
              >
                <span>Рассчитать стоимость в BYN</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                onClick={onOpenBooking}
                className="cursor-pointer inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] backdrop-blur-md text-white font-medium text-sm sm:text-base border border-white/[0.14] hover:border-white/25 transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-[#E7A460]" />
                <span>Бесплатный осмотр ЛКП</span>
              </button>
            </div>

            {/* Certified Materials Trust Line */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#9AA1AA]">
              <span className="inline-flex items-center gap-1.5 text-[#D8DDE4]">
                <Sparkles className="w-3.5 h-3.5 text-[#D48B44]" />
                Официальные материалы:
              </span>
              {['XPEL', 'SunTek', 'LLumar', 'Gyeon Q²', 'Koch-Chemie', 'Rupes'].map((brand) => (
                <span
                  key={brand}
                  className="font-mono tracking-wider uppercase text-[11px] text-[#8E96A0]"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Telemetry Strip */}
      <div className="relative z-10 border-t border-white/[0.08] bg-[#0A0B0D]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-white/[0.07]">
            {STUDIO_SPECS.map((spec) => (
              <div key={spec.label} className="py-5 px-4 sm:px-6 first:pl-0 lg:first:pl-0">
                <div className="font-mono text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  {spec.value}
                </div>
                <div className="mt-1 text-xs sm:text-[13px] text-[#9AA1AA] leading-snug">
                  {spec.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Scroll Hint */}
      <a
        href="#services"
        aria-label="Перейти к услугам"
        className="hidden xl:flex absolute right-8 bottom-28 z-10 flex-col items-center gap-2 text-[10px] font-mono tracking-[0.2em] uppercase text-[#8E96A0] hover:text-[#E7A460] transition-colors"
      >
        <span className="[writing-mode:vertical-rl] rotate-180">Листайте вниз</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#D48B44]" />
      </a>
    </section>
  );
};
