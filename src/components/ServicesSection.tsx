import React from 'react';
import { ArrowUpRight, Check, Clock, Shield, Plus } from 'lucide-react';
import { CORE_SERVICES, QUICK_ADDONS, formatByn } from '../data/detailingData';

interface ServicesSectionProps {
  onSelectServiceForCalculator: (calculatorIds: string[]) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForCalculator,
}) => {
  return (
    <section id="services" className="relative py-24 sm:py-28 bg-[#0A0B0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[#E7A460] mb-3">
              <span className="w-6 h-[1px] bg-[#D48B44]" />
              Направления ателье
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
              Защита и реставрация <span className="text-[#9AA1AA]">заводского уровня</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9AA1AA] max-w-md leading-relaxed">
            Работаем строго по технологическим картам производителей. Каждая услуга
            сопровождается замером толщины ЛКП и официальной гарантией в Минске.
          </p>
        </div>

        {/* 2x2 Architectural Grid of Core Services */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CORE_SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className="atelier-card group rounded-2xl overflow-hidden flex flex-col"
            >
              {/* Photo Header */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#121417]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-[#121417]/30 to-transparent" />

                {/* Top Metadata Row */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase px-3 py-1.5 rounded-lg bg-[#0A0B0D]/80 backdrop-blur-md text-[#E7A460] border border-white/10">
                    0{idx + 1} / {service.tag}
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-1.5 rounded-lg bg-[#0A0B0D]/75 backdrop-blur-md text-[#DCE1E7] border border-white/10">
                    {service.specBadge}
                  </span>
                </div>

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#C1C8D0] mt-1">
                      {service.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-sm text-[#A9B1BA] leading-relaxed">
                    {service.description}
                  </p>

                  {/* Highlights Checklist */}
                  <ul className="mt-5 space-y-2.5">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#D8DDE4]">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-[#D48B44]/15 border border-[#D48B44]/40 flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 text-[#E7A460]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Price & Action Bar */}
                <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-5">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#808892]">
                        Стоимость
                      </div>
                      <div className="font-mono text-xl font-semibold text-white mt-0.5">
                        от {formatByn(service.priceFrom)}
                      </div>
                    </div>

                    <div className="h-9 w-[1px] bg-white/[0.08]" />

                    <div className="space-y-1 text-xs text-[#9AA1AA]">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#D48B44]" />
                        <span>{service.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-[#D48B44]" />
                        <span>{service.warranty}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectServiceForCalculator(service.calculatorIds)}
                    className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-[#D48B44] text-white hover:text-[#0A0B0D] text-xs sm:text-sm font-semibold border border-white/10 hover:border-[#D48B44] transition-all duration-200"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Рассчитать</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Specialized Minsk Services Strip */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#121417]/80 p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h3 className="font-display text-base sm:text-lg font-medium text-white">
              Точечный детейлинг и опции
            </h3>
            <a
              href="#calculator"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#E7A460] hover:text-white transition-colors"
            >
              Все опции в калькуляторе
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QUICK_ADDONS.map((addon) => (
              <div
                key={addon.name}
                className="rounded-xl bg-[#0D0F12] border border-white/[0.06] hover:border-[#D48B44]/30 p-4 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-semibold text-white leading-snug">
                    {addon.name}
                  </div>
                </div>
                <p className="mt-1.5 text-xs text-[#8E96A0] leading-relaxed">
                  {addon.desc}
                </p>
                <div className="mt-3 font-mono text-xs font-medium text-[#E7A460]">
                  {addon.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
