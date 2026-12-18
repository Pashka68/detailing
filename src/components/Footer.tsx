import React from 'react';
import { ArrowUp } from 'lucide-react';
import { STUDIO_INFO } from '../data/detailingData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#07080A] border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#14171C] border border-white/15 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path
                    d="M4 17L9 6H19L16.5 11H11.5L9.5 15H17.5L15.5 19H4V17Z"
                    fill="currentColor"
                  />
                  <path d="M19 6L21 10L17.5 11L19 6Z" fill="#D48B44" />
                </svg>
              </div>
              <span className="font-display text-base font-semibold tracking-[0.14em] text-white">
                {STUDIO_INFO.brand}
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase px-2 py-0.5 rounded bg-[#D48B44]/15 text-[#E7A460]">
                МИНСК
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#858D97] max-w-sm leading-relaxed">
              Премиальное детейлинг-ателье полного цикла в Минске. Бронирование полиуретаном
              XPEL и SunTek, керамическая защита 9H, восстановительная полировка и уход за салоном.
            </p>
            <div className="text-[11px] font-mono text-[#646B74]">
              {STUDIO_INFO.legal}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-2.5">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78808A]">
              Навигация
            </div>
            <ul className="space-y-2 text-sm text-[#A5ADB7]">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Услуги и цены
                </a>
              </li>
              <li>
                <a href="#before-after" className="hover:text-white transition-colors">
                  До и После
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-white transition-colors">
                  Калькулятор BYN
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors">
                  Портфолио работ
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">
                  Карта и контакты
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts + Back to Top */}
          <div className="md:col-span-4 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78808A]">
                Связь со студией
              </div>
              <a
                href={STUDIO_INFO.phoneHref}
                className="block font-mono text-base font-semibold text-white hover:text-[#E7A460] transition-colors"
              >
                {STUDIO_INFO.phoneDisplay}
              </a>
              <p className="text-xs text-[#8E96A0]">
                {STUDIO_INFO.address} • {STUDIO_INFO.hours}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
              <span className="text-[11px] text-[#646B74]">
                © {new Date().getFullYear()} GRAFiT Минск
              </span>
              <a
                href="#top"
                aria-label="Вернуться наверх"
                className="inline-flex items-center gap-1.5 text-xs text-[#9AA1AA] hover:text-[#E7A460] transition-colors"
              >
                <span>Наверх</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
