import React, { useRef, useState, useCallback } from 'react';
import { MoveHorizontal, Sparkles, Gauge, ShieldCheck, Layers } from 'lucide-react';

export const BeforeAfterShowcase: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(52);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPercent));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((prev) => Math.max(4, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((prev) => Math.min(96, prev + 5));
    }
  };

  return (
    <section
      id="before-after"
      className="relative py-24 sm:py-28 bg-[#0E1014] border-y border-white/[0.06] overflow-hidden"
    >
      {/* Subtle architectural background grid */}
      <div className="absolute inset-0 bg-atelier-grid opacity-45 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] copper-glow pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[#E7A460] mb-3">
              <span className="w-6 h-[1px] bg-[#D48B44]" />
              Инспекция под светом Scangrip
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
              Результат коррекции ЛКП <span className="text-[#9AA1AA]">в макро-деталях</span>
            </h2>
          </div>

          {/* Preset Quick Buttons */}
          <div className="inline-flex items-center p-1 rounded-xl bg-[#0A0B0D] border border-white/[0.08] self-start lg:self-auto">
            {[
              { label: 'Показать ДО', value: 88 },
              { label: '50 / 50', value: 50 },
              { label: 'Показать ПОСЛЕ', value: 12 },
            ].map((preset) => {
              const active = Math.abs(sliderPos - preset.value) < 6;
              return (
                <button
                  key={preset.label}
                  onClick={() => setSliderPos(preset.value)}
                  className={`cursor-pointer px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
                    active
                      ? 'bg-[#D48B44] text-[#0A0B0D] font-semibold'
                      : 'text-[#9AA1AA] hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 12-col Split: Slider + Engineering Telemetry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Interactive Before / After Frame */}
          <div className="lg:col-span-8 flex flex-col">
            <div
              ref={containerRef}
              role="slider"
              tabIndex={0}
              aria-label="Сравнение состояния лакокрасочного покрытия до и после полировки"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(sliderPos)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onKeyDown={handleKeyDown}
              className="relative w-full aspect-[16/10] sm:aspect-[16/9.5] rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0A0B0D] select-none touch-none cursor-ew-resize shadow-[0_30px_80px_-24px_rgba(0,0,0,0.9)] focus:outline-none focus:ring-2 focus:ring-[#D48B44]"
            >
              {/* AFTER Layer (Full Background — Clean Mirror Gloss) */}
              <img
                src="./images/after-paint.jpg"
                alt="После 3-этапной полировки и нанесения керамики 9H"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover object-[50%_78%] scale-[1.28] pointer-events-none"
              />

              {/* BEFORE Layer (Clipped Left Side — Swirls & Wash Marring) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src="./images/before-paint.jpg"
                  alt="До полировки: паутинка, риски и голограммы от моек"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-[50%_78%] scale-[1.28]"
                />
              </div>

              {/* Subtle Top Vignette for Badges */}
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0A0B0D]/80 to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A0B0D]/80 to-transparent pointer-events-none" />

              {/* Top Left BEFORE Label */}
              <div className="absolute top-4 left-4 pointer-events-none">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0A0B0D]/80 backdrop-blur-md border border-white/15">
                  <span className="w-2 h-2 rounded-full bg-rose-400" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-white">
                    ДО • Паутинка и риски
                  </span>
                </div>
              </div>

              {/* Top Right AFTER Label */}
              <div className="absolute top-4 right-4 pointer-events-none">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0A0B0D]/80 backdrop-blur-md border border-[#D48B44]/40">
                  <span className="w-2 h-2 rounded-full bg-[#E7A460]" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#F4E3CE]">
                    ПОСЛЕ • Полировка + 9H
                  </span>
                </div>
              </div>

              {/* Vertical Divider Line + Tactile Handle */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-white/40 via-[#E7A460] to-white/40 shadow-[0_0_18px_rgba(212,139,68,0.85)] pointer-events-none"
                style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
              >
                <div
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#0A0B0D]/95 border-2 border-[#E7A460] flex items-center justify-center shadow-[0_0_28px_rgba(212,139,68,0.65)] transition-transform ${
                    isDragging ? 'scale-110' : 'scale-100'
                  }`}
                >
                  <MoveHorizontal className="w-5 h-5 text-[#E7A460]" />
                </div>
              </div>

              {/* Bottom Interaction Hint */}
              <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 pointer-events-none">
                <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase px-3 py-1 rounded-full bg-[#0A0B0D]/75 backdrop-blur-md text-[#C9D0D8] border border-white/10">
                  Потяните ползунок влево / вправо
                </span>
              </div>
            </div>
          </div>

          {/* Right Inspection Telemetry Sheet */}
          <div className="lg:col-span-4 rounded-2xl bg-[#121418] border border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#E7A460]">
                  Карта замеров ЛКП
                </span>
                <span className="font-mono text-[11px] text-[#8A929B]">
                  BMW M5 • Black Sapphire
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {/* Metric 1 */}
                <div className="rounded-xl bg-[#0B0D10] border border-white/[0.06] p-4">
                  <div className="flex items-center justify-between text-xs text-[#9AA1AA] mb-2">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#D48B44]" />
                      Глубина глянца (60° Gloss Unit)
                    </span>
                    <span className="font-mono text-[#E7A460]">+53%</span>
                  </div>
                  <div className="flex items-baseline justify-between font-mono">
                    <span className="text-sm text-[#7B838D] line-through">64 GU</span>
                    <span className="text-2xl font-semibold text-white">98 GU</span>
                  </div>
                  <div className="mt-2.5 h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                    <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-[#D48B44] to-[#F3C58D]" />
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="rounded-xl bg-[#0B0D10] border border-white/[0.06] p-4">
                  <div className="flex items-center justify-between text-xs text-[#9AA1AA] mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Gauge className="w-3.5 h-3.5 text-[#D48B44]" />
                      Безопасный съём лака
                    </span>
                    <span className="font-mono text-emerald-400">Норма</span>
                  </div>
                  <div className="flex items-baseline justify-between font-mono">
                    <span className="text-sm text-[#9AA1AA]">128 мкм → 124 мкм</span>
                    <span className="text-sm font-semibold text-white">-4 мкм</span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#7F8791] leading-relaxed">
                    Сохраняем более 95% заводского запаса лака под последующие циклы обслуживания.
                  </p>
                </div>

                {/* Metric 3 */}
                <div className="rounded-xl bg-[#0B0D10] border border-white/[0.06] p-4">
                  <div className="flex items-center justify-between text-xs text-[#9AA1AA] mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#D48B44]" />
                      Финишная фиксация
                    </span>
                  </div>
                  <div className="text-sm font-medium text-white">
                    Gyeon Q² Infinite (2 слоя) + TopCoat
                  </div>
                  <div className="mt-1 text-xs text-[#8E96A0]">
                    Угол смачивания 115° • Защита от зимней соли Минска
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#E7A460] shrink-0" />
              <p className="text-xs text-[#9AA1AA] leading-relaxed">
                Приезжайте на <strong className="text-white">бесплатную диагностику ЛКП</strong> — замерим лак толщиномером и покажем реальное состояние кузова под лампой.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
