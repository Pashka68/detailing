import React, { useState } from 'react';
import {
  ChevronDown,
  MapPin,
  Phone,
  Clock,
  Navigation,
  Send,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { FAQ_ITEMS, STUDIO_INFO } from '../data/detailingData';

interface FaqAndLocationProps {
  onOpenBooking: () => void;
}

export const FaqAndLocation: React.FC<FaqAndLocationProps> = ({ onOpenBooking }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* FAQ Section */}
      <section className="relative py-24 sm:py-28 bg-[#0E1014] border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[#E7A460] mb-3">
              <span className="w-5 h-[1px] bg-[#D48B44]" />
              Частые вопросы
              <span className="w-5 h-[1px] bg-[#D48B44]" />
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Важные детали перед записью
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-[#15181E] border-[#D48B44]/40'
                      : 'bg-[#111317] border-white/[0.07] hover:border-white/15'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="cursor-pointer w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left"
                  >
                    <span className="text-sm sm:text-base font-semibold text-white leading-snug">
                      {item.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                        isOpen
                          ? 'bg-[#D48B44] text-[#0A0B0D] rotate-180'
                          : 'bg-white/[0.05] text-[#9AA1AA]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-[#B7BFC8] leading-relaxed border-t border-white/[0.06] mt-0">
                      <p className="pt-4">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section id="location" className="relative py-24 sm:py-28 bg-[#0A0B0D] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[#E7A460] mb-3">
                <span className="w-6 h-[1px] bg-[#D48B44]" />
                Расположение в Минске
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                Ждём вас на <span className="text-[#E7A460]">Тимирязева, 65Б</span>
              </h2>
            </div>
            <p className="text-sm text-[#9AA1AA] max-w-md">
              Удобный заезд с пр-та Победителей и ул. Орловской, 3 минуты от ТЦ «Замок».
              Приезжайте на бесплатный замер ЛКП и консультацию с мастером.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left 5 cols: Contact Panel */}
            <div className="lg:col-span-5 rounded-2xl bg-[#111317] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between gap-7">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#D48B44]/12 border border-[#D48B44]/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#E7A460]" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[#868E98]">
                      Адрес ателье
                    </div>
                    <div className="text-base font-semibold text-white mt-0.5">
                      {STUDIO_INFO.address}
                    </div>
                    <div className="text-xs text-[#9AA1AA] mt-1 leading-relaxed">
                      {STUDIO_INFO.landmark}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#D48B44]/12 border border-[#D48B44]/30 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#E7A460]" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[#868E98]">
                      Телефон и запись
                    </div>
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="font-mono text-lg font-semibold text-white hover:text-[#E7A460] transition-colors inline-block mt-0.5"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                    <div className="text-xs text-[#9AA1AA] mt-0.5">
                      Отвечаем за 5 минут в мессенджерах
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#D48B44]/12 border border-[#D48B44]/30 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#E7A460]" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[#868E98]">
                      График работы
                    </div>
                    <div className="text-base font-semibold text-white mt-0.5">
                      {STUDIO_INFO.hours}
                    </div>
                    <div className="text-xs text-[#9AA1AA] mt-0.5">
                      Без выходных • выдача авто возможна до 22:00 по договорённости
                    </div>
                  </div>
                </div>

                {/* Messengers Row */}
                <div className="pt-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#868E98] mb-3">
                    Написать напрямую
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    <a
                      href={STUDIO_INFO.telegram}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#0B0D10] hover:bg-[#191D23] border border-white/[0.08] hover:border-[#D48B44]/40 text-xs font-medium text-white transition-all"
                    >
                      <Send className="w-3.5 h-3.5 text-[#E7A460]" />
                      Telegram
                    </a>
                    <a
                      href={STUDIO_INFO.viber}
                      className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#0B0D10] hover:bg-[#191D23] border border-white/[0.08] hover:border-[#D48B44]/40 text-xs font-medium text-white transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#E7A460]" />
                      Viber
                    </a>
                    <a
                      href={STUDIO_INFO.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#0B0D10] hover:bg-[#191D23] border border-white/[0.08] hover:border-[#D48B44]/40 text-xs font-medium text-white transition-all"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-3.5 h-3.5 text-[#E7A460]"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                      Instagram
                    </a>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenBooking}
                className="cursor-pointer w-full py-4 rounded-xl bg-[#D48B44] hover:bg-[#E7A460] text-[#0A0B0D] font-semibold text-sm transition-colors shadow-[0_14px_36px_-10px_rgba(212,139,68,0.45)]"
              >
                Записаться на бесплатный осмотр
              </button>
            </div>

            {/* Right 7 cols: Bespoke Architectural Minsk Map Card */}
            <div className="lg:col-span-7 rounded-2xl bg-[#111317] border border-white/[0.08] overflow-hidden relative min-h-[380px] sm:min-h-[450px] flex flex-col justify-between">
              {/* Stylized Vector Map of Central-West Minsk (Timiryazeva / Pobediteley / Orlovskaya / Svislach) */}
              <svg
                viewBox="0 0 800 500"
                className="absolute inset-0 w-full h-full object-cover"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <radialGradient id="pinHalo" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#D48B44" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#D48B44" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Base obsidian map tile */}
                <rect width="800" height="500" fill="#0D0F13" />

                {/* Subtle urban blocks */}
                <g fill="#13161C" stroke="#1B1F27" strokeWidth="1">
                  <rect x="40" y="30" width="120" height="75" rx="6" />
                  <rect x="180" y="40" width="140" height="65" rx="6" />
                  <rect x="360" y="30" width="120" height="90" rx="6" />
                  <rect x="520" y="190" width="150" height="80" rx="8" />
                  <rect x="110" y="190" width="145" height="95" rx="8" />
                  <rect x="290" y="210" width="135" height="85" rx="8" />
                  <rect x="65" y="330" width="160" height="100" rx="8" />
                  <rect x="275" y="340" width="170" height="95" rx="8" />
                  <rect x="490" y="330" width="145" height="110" rx="8" />
                </g>

                {/* Svislach River & Komsomolskoye Lake (East side of Pobediteley) */}
                <path
                  d="M 650 -20 C 610 90, 690 155, 665 260 C 640 355, 735 420, 710 520 L 820 520 L 820 -20 Z"
                  fill="#101822"
                  stroke="#1E2C3D"
                  strokeWidth="2"
                />
                <text
                  x="705"
                  y="140"
                  fill="#4A6482"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="2"
                >
                  КОМСОМОЛЬСКОЕ
                </text>
                <text
                  x="728"
                  y="156"
                  fill="#4A6482"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="2"
                >
                  ОЗЕРО
                </text>

                {/* Secondary streets grid */}
                <g stroke="#1E222B" strokeWidth="3" fill="none">
                  <path d="M 0 150 L 700 150" />
                  <path d="M 240 0 L 240 500" />
                  <path d="M 0 380 L 650 380" />
                  <path d="M 100 0 L 100 500" />
                </g>

                {/* Major Minsk Avenues */}
                {/* ул. Орловская (East-West upper corridor) */}
                <path
                  d="M -20 135 Q 250 118, 495 155 T 820 185"
                  stroke="#2B313C"
                  strokeWidth="12"
                  fill="none"
                />
                <path
                  d="M -20 135 Q 250 118, 495 155 T 820 185"
                  stroke="#3E4654"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  fill="none"
                />

                {/* пр-т Победителей (NW-SE main arterial) */}
                <path
                  d="M 410 -20 C 460 115, 535 235, 620 520"
                  stroke="#323845"
                  strokeWidth="14"
                  fill="none"
                />
                <path
                  d="M 410 -20 C 460 115, 535 235, 620 520"
                  stroke="#D48B44"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                  fill="none"
                />

                {/* ул. Тимирязева (Parallel to Pobediteley — Studio Street!) */}
                <path
                  d="M 255 -20 C 310 130, 385 265, 470 520"
                  stroke="#363D4B"
                  strokeWidth="12"
                  fill="none"
                />
                <path
                  d="M 255 -20 C 310 130, 385 265, 470 520"
                  stroke="#E7A460"
                  strokeOpacity="0.7"
                  strokeWidth="2"
                  fill="none"
                />

                {/* Road Labels */}
                <g fill="#8C95A2" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="600">
                  <text x="115" y="122" transform="rotate(-3, 115, 122)">
                    ул. Орловская →
                  </text>
                  <text x="488" y="340" transform="rotate(66, 488, 340)" fill="#B5BDC8">
                    пр-т Победителей
                  </text>
                  <text x="315" y="365" transform="rotate(67, 315, 365)" fill="#E7A460">
                    ул. Тимирязева
                  </text>
                </g>

                {/* Landmark: ТЦ «Замок» */}
                <g transform="translate(525, 255)">
                  <rect
                    x="-44"
                    y="-14"
                    width="88"
                    height="26"
                    rx="6"
                    fill="#181C24"
                    stroke="#2D3440"
                    strokeWidth="1"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill="#A8B0BC"
                    fontSize="10.5"
                    fontFamily="Manrope, sans-serif"
                    fontWeight="600"
                  >
                    ТЦ «Замок»
                  </text>
                </g>

                {/* Landmark: Метро Молодёжная */}
                <g transform="translate(225, 435)">
                  <circle cx="-48" cy="0" r="8" fill="#1F2937" stroke="#EF4444" strokeWidth="1.5" />
                  <text
                    x="-48"
                    y="3.5"
                    textAnchor="middle"
                    fill="#F87171"
                    fontSize="9"
                    fontWeight="700"
                  >
                    М
                  </text>
                  <text
                    x="-34"
                    y="4"
                    fill="#8C95A2"
                    fontSize="10.5"
                    fontFamily="Manrope, sans-serif"
                  >
                    Молодёжная (7 мин)
                  </text>
                </g>

                {/* Studio Pin Halo */}
                <circle cx="378" cy="245" r="78" fill="url(#pinHalo)" />
              </svg>

              {/* Pulsing Studio Pin Positioned Directly on Timiryazeva 65B */}
              <div
                className="absolute z-10 flex flex-col items-center pointer-events-none"
                style={{ left: '47.2%', top: '49%', transform: 'translate(-50%, -100%)' }}
              >
                <div className="mb-2 px-3.5 py-2 rounded-xl bg-[#0A0B0D]/95 border border-[#D48B44]/60 shadow-[0_14px_34px_rgba(0,0,0,0.85)] backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-xs font-semibold tracking-wider text-white">
                      GRAFiT
                    </span>
                    <span className="font-mono text-[10px] text-[#E7A460]">
                      65Б
                    </span>
                  </div>
                  <div className="text-[10px] text-[#9AA1AA] mt-0.5 whitespace-nowrap">
                    Въезд со стороны ул. Тимирязева
                  </div>
                </div>
                <div className="relative flex items-center justify-center">
                  <span className="animate-studio-pulse absolute w-8 h-8 rounded-full bg-[#D48B44]/50" />
                  <span className="relative w-4 h-4 rounded-full bg-[#E7A460] border-2 border-[#0A0B0D] shadow-[0_0_20px_#D48B44]" />
                </div>
              </div>

              {/* Top Overlay Coordinates */}
              <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] px-3 py-1.5 rounded-lg bg-[#0A0B0D]/85 backdrop-blur-md text-[#C9D0D8] border border-white/10">
                  {STUDIO_INFO.coordinates}
                </span>
                <span className="font-mono text-[11px] px-3 py-1.5 rounded-lg bg-[#0A0B0D]/85 backdrop-blur-md text-[#E7A460] border border-[#D48B44]/30">
                  Минск • Центральный р-н
                </span>
              </div>

              {/* Bottom Map Action Bar */}
              <div className="relative z-10 p-4 sm:p-5 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/90 to-transparent flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-[#C5CCD4]">
                  Построить маршрут до боксов студии:
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={STUDIO_INFO.yandexMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D48B44] hover:bg-[#E7A460] text-[#0A0B0D] text-xs font-semibold transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Яндекс Карты
                  </a>
                  <a
                    href={STUDIO_INFO.googleMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-medium border border-white/15 transition-colors"
                  >
                    Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
