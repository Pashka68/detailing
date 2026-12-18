import React from 'react';
import {
  Check,
  Clock,
  Sparkles,
  Tag,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  VEHICLE_CLASSES,
  PAINT_CONDITIONS,
  CALCULATOR_SERVICES,
  VehicleClassId,
  PaintConditionId,
  formatByn,
} from '../data/detailingData';

export interface CalculatorSummary {
  vehicleClassId: VehicleClassId;
  vehicleClassName: string;
  paintConditionId: PaintConditionId;
  paintConditionName: string;
  selectedServiceIds: string[];
  selectedServiceNames: string[];
  subtotalByn: number;
  discountByn: number;
  totalByn: number;
  estimatedDays: number;
}

interface PriceCalculatorProps {
  vehicleClass: VehicleClassId;
  setVehicleClass: (id: VehicleClassId) => void;
  paintCondition: PaintConditionId;
  setPaintCondition: (id: PaintConditionId) => void;
  selectedIds: string[];
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  onBookWithSummary: (summary: CalculatorSummary) => void;
}

const VehicleSilhouette: React.FC<{ id: VehicleClassId; active: boolean }> = ({ id, active }) => {
  const stroke = active ? '#E7A460' : '#7C8590';
  if (id === 'sedan') {
    return (
      <svg viewBox="0 0 120 42" fill="none" className="w-24 h-9">
        <path
          d="M12 28H8C6.5 28 5.5 26.8 6 25.3L8.2 19.5C9 17.5 10.8 16 13 15.6L28 13.5L43 6.8C46 5.5 49.5 5 53 5H74C78 5 81.8 6.4 84.8 8.8L95 15.5L108.5 17.8C111.5 18.3 114 20.8 114 24V26.5C114 27.3 113.3 28 112.5 28H105"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M32 28H88" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="25" cy="28" r="6.5" stroke={stroke} strokeWidth="1.8" />
        <circle cx="95" cy="28" r="6.5" stroke={stroke} strokeWidth="1.8" />
      </svg>
    );
  }
  if (id === 'crossover') {
    return (
      <svg viewBox="0 0 120 44" fill="none" className="w-24 h-9">
        <path
          d="M12 30H8C6.5 30 5.5 28.8 6 27.3L8 19.5C8.8 17 10.8 15.2 13.5 14.8L27 13L41 5.8C44 4.5 47.5 4 51 4H79C83.5 4 87.5 6 90.2 9.5L96.5 15.5L108.5 17.5C111.8 18 114 20.8 114 24.2V28.5C114 29.3 113.3 30 112.5 30H105"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M33 30H87" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="25" cy="30" r="7.2" stroke={stroke} strokeWidth="1.8" />
        <circle cx="95" cy="30" r="7.2" stroke={stroke} strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 46" fill="none" className="w-24 h-9">
      <path
        d="M12 32H8.5C7 32 6 30.8 6 29.3V18.5C6 16.5 7.2 14.8 9.2 14.4L24 12.5L32 5.2C33.8 3.8 36 3 38.4 3H88C91.5 3 94.5 5 95.8 8.2L99.5 15L109.5 16.8C112.2 17.3 114 19.8 114 22.6V30.5C114 31.3 113.3 32 112.5 32H105"
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M34 32H86" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="25" cy="32" r="7.8" stroke={stroke} strokeWidth="1.8" />
      <circle cx="95" cy="32" r="7.8" stroke={stroke} strokeWidth="1.8" />
    </svg>
  );
};

export const PriceCalculator: React.FC<PriceCalculatorProps> = ({
  vehicleClass,
  setVehicleClass,
  paintCondition,
  setPaintCondition,
  selectedIds,
  setSelectedIds,
  onBookWithSummary,
}) => {
  const activeClass =
    VEHICLE_CLASSES.find((v) => v.id === vehicleClass) ?? VEHICLE_CLASSES[0];
  const activeCondition =
    PAINT_CONDITIONS.find((c) => c.id === paintCondition) ?? PAINT_CONDITIONS[0];

  const getAdjustedPrice = (basePrice: number) => {
    const raw = basePrice * activeClass.multiplier;
    return Math.round(raw / 10) * 10;
  };

  const toggleService = (serviceId: string) => {
    const target = CALCULATOR_SERVICES.find((s) => s.id === serviceId);
    if (!target) return;

    setSelectedIds((prev) => {
      if (prev.includes(serviceId)) {
        return prev.filter((id) => id !== serviceId);
      }
      let next = [...prev];
      if (target.exclusiveGroup) {
        const groupIds = CALCULATOR_SERVICES.filter(
          (s) => s.exclusiveGroup === target.exclusiveGroup
        ).map((s) => s.id);
        next = next.filter((id) => !groupIds.includes(id));
      }
      next.push(serviceId);
      return next;
    });
  };

  const selectedItems = CALCULATOR_SERVICES.filter((item) =>
    selectedIds.includes(item.id)
  );

  // If user already chose dedicated multi-stage polishing, do not double-charge prep addon
  const hasExplicitPolishing = selectedIds.includes('polish-multi');
  const effectivePrepAddon =
    selectedItems.length > 0 && !hasExplicitPolishing
      ? getAdjustedPrice(activeCondition.prepAddonByn)
      : 0;

  const servicesSubtotal = selectedItems.reduce(
    (sum, item) => sum + getAdjustedPrice(item.basePriceByn),
    0
  );
  const subtotalByn = servicesSubtotal + effectivePrepAddon;

  // Automatic 10% complex discount if 2 or more core services selected
  const coreCount = selectedItems.filter((item) => item.isCore).length;
  const qualifiesForDiscount = coreCount >= 2;
  const discountByn = qualifiesForDiscount ? Math.round((subtotalByn * 0.1) / 10) * 10 : 0;
  const totalByn = Math.max(0, subtotalByn - discountByn);

  const rawDays = selectedItems.reduce((sum, item) => sum + item.durationDays, 0);
  const estimatedDays = rawDays > 0 ? Math.max(1, Math.ceil(rawDays * 0.85)) : 0;

  const handleBookClick = () => {
    const names = selectedItems.map((s) => s.name);
    if (effectivePrepAddon > 0) {
      names.push(`Подготовка ЛКП (${activeCondition.name})`);
    }
    onBookWithSummary({
      vehicleClassId: activeClass.id,
      vehicleClassName: activeClass.name,
      paintConditionId: activeCondition.id,
      paintConditionName: activeCondition.name,
      selectedServiceIds: selectedIds,
      selectedServiceNames: names,
      subtotalByn,
      discountByn,
      totalByn,
      estimatedDays,
    });
  };

  const groups: Array<{
    key: 'protection' | 'polishing' | 'interior' | 'extras';
    title: string;
    subtitle: string;
  }> = [
    {
      key: 'protection',
      title: 'Антигравийная плёнка PPF и керамика',
      subtitle: 'Выберите один вариант PPF и при желании добавьте керамику 9H',
    },
    {
      key: 'polishing',
      title: 'Коррекция и полировка кузова',
      subtitle: 'Удаление царапин, паутинки и придание выставочного блеска',
    },
    {
      key: 'interior',
      title: 'Салон и натуральная кожа',
      subtitle: 'Безопасная детейлинг-химчистка, защита кожи и озонация',
    },
    {
      key: 'extras',
      title: 'Точечная защита и опции',
      subtitle: 'Детали, которые завершают идеальный образ автомобиля',
    },
  ];

  return (
    <section id="calculator" className="relative py-24 sm:py-28 bg-[#0A0B0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[#E7A460] mb-3">
              <span className="w-6 h-[1px] bg-[#D48B44]" />
              Онлайн-конфигуратор • Минск
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
              Рассчитайте стоимость <span className="text-[#9AA1AA]">для вашего авто</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#D48B44]/10 border border-[#D48B44]/30 text-xs sm:text-sm text-[#F3D8B8] self-start lg:self-auto">
            <Tag className="w-4 h-4 text-[#E7A460] shrink-0" />
            <span>
              При выборе от 2 основных услуг — <strong>автоматическая выгода −10%</strong>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 columns: Steps */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step 1: Vehicle Class */}
            <div className="rounded-2xl bg-[#111317] border border-white/[0.08] p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#D48B44]/15 text-[#E7A460] border border-[#D48B44]/30">
                    ШАГ 01
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-medium text-white">
                    Выберите класс автомобиля
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {VEHICLE_CLASSES.map((cls) => {
                  const active = cls.id === vehicleClass;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => setVehicleClass(cls.id)}
                      className={`cursor-pointer text-left rounded-xl p-4 border transition-all duration-200 flex flex-col justify-between gap-3 ${
                        active
                          ? 'bg-[#191D23] border-[#D48B44] shadow-[0_0_25px_-8px_rgba(212,139,68,0.4)]'
                          : 'bg-[#0C0E11] border-white/[0.07] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-[10px] tracking-[0.16em] uppercase ${
                            active ? 'text-[#E7A460]' : 'text-[#77808A]'
                          }`}
                        >
                          {cls.code}
                        </span>
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            active
                              ? 'border-[#E7A460] bg-[#D48B44]'
                              : 'border-white/20'
                          }`}
                        >
                          {active && <Check className="w-2.5 h-2.5 text-[#0A0B0D]" />}
                        </span>
                      </div>

                      <div className="py-1">
                        <VehicleSilhouette id={cls.id} active={active} />
                      </div>

                      <div>
                        <div className="text-sm font-semibold text-white leading-snug">
                          {cls.name}
                        </div>
                        <div className="mt-1 text-[11px] text-[#8A929B] leading-relaxed">
                          {cls.examples}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Paint Condition */}
            <div className="rounded-2xl bg-[#111317] border border-white/[0.08] p-5 sm:p-7">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#D48B44]/15 text-[#E7A460] border border-[#D48B44]/30">
                  ШАГ 02
                </span>
                <h3 className="font-display text-base sm:text-lg font-medium text-white">
                  Состояние лакокрасочного покрытия
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {PAINT_CONDITIONS.map((cond) => {
                  const active = cond.id === paintCondition;
                  const addonPrice = getAdjustedPrice(cond.prepAddonByn);
                  return (
                    <button
                      key={cond.id}
                      type="button"
                      onClick={() => setPaintCondition(cond.id)}
                      className={`cursor-pointer text-left rounded-xl p-4 border transition-all ${
                        active
                          ? 'bg-[#191D23] border-[#D48B44]'
                          : 'bg-[#0C0E11] border-white/[0.07] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white">
                          {cond.name}
                        </span>
                        <span className="font-mono text-[11px] text-[#E7A460]">
                          {addonPrice === 0 ? '0 BYN' : `+${addonPrice}`}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#8D959F] leading-relaxed">
                        {cond.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3.5 text-xs text-[#9AA1AA] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D48B44] shrink-0" />
                <span>
                  {hasExplicitPolishing
                    ? 'Вы уже включили полноценную детейлинг-полировку — дополнительная подготовка не начисляется.'
                    : activeCondition.note}
                </span>
              </p>
            </div>

            {/* Step 3: Services Selection */}
            <div className="rounded-2xl bg-[#111317] border border-white/[0.08] p-5 sm:p-7 space-y-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#D48B44]/15 text-[#E7A460] border border-[#D48B44]/30">
                    ШАГ 03
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-medium text-white">
                    Соберите комплекс работ
                  </h3>
                </div>

                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedIds([])}
                    className="cursor-pointer inline-flex items-center gap-1.5 text-xs text-[#8E96A0] hover:text-white transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Сбросить выбор
                  </button>
                )}
              </div>

              {groups.map((group) => {
                const items = CALCULATOR_SERVICES.filter(
                  (s) => s.category === group.key
                );
                return (
                  <div key={group.key}>
                    <div className="mb-3">
                      <h4 className="text-sm font-semibold text-white">
                        {group.title}
                      </h4>
                      <p className="text-xs text-[#818993] mt-0.5">
                        {group.subtitle}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {items.map((item) => {
                        const checked = selectedIds.includes(item.id);
                        const price = getAdjustedPrice(item.basePriceByn);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleService(item.id)}
                            className={`cursor-pointer text-left rounded-xl p-4 border transition-all duration-200 flex flex-col justify-between gap-3 ${
                              checked
                                ? 'bg-[#191D23] border-[#D48B44] shadow-[0_0_24px_-10px_rgba(212,139,68,0.4)]'
                                : 'bg-[#0C0E11] border-white/[0.07] hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-sm font-semibold text-white leading-snug">
                                    {item.name}
                                  </span>
                                  {item.popular && (
                                    <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#D48B44]/15 text-[#E7A460]">
                                      Хит
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-[#8D959F] leading-relaxed">
                                  {item.shortDesc}
                                </p>
                              </div>

                              <span
                                className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                  checked
                                    ? 'bg-[#D48B44] border-[#D48B44] text-[#0A0B0D]'
                                    : 'border-white/20 bg-white/[0.02]'
                                }`}
                              >
                                {checked && <Check className="w-3.5 h-3.5 stroke-[2.8]" />}
                              </span>
                            </div>

                            <div className="flex items-center justify-between pt-2.5 border-t border-white/[0.06] text-xs">
                              <span className="font-mono text-[#8A929B]">
                                {item.material ?? item.warranty}
                              </span>
                              <span className="font-mono text-sm font-semibold text-white">
                                {formatByn(price)}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 4 columns: Sticky Spec Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-2xl bg-gradient-to-b from-[#171A20] to-[#101216] border border-white/[0.11] p-6 sm:p-7 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.85)]">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E7A460]">
                    Предварительная смета
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white mt-0.5">
                    Ваш проект
                  </h3>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-white/[0.05] text-[#C9D0D8] border border-white/10">
                  {activeClass.code}
                </span>
              </div>

              {/* Selected Class & Paint Meta */}
              <div className="mt-4 space-y-2 text-xs text-[#9AA1AA] pb-4 border-b border-white/[0.08]">
                <div className="flex justify-between gap-2">
                  <span>Класс авто:</span>
                  <span className="text-white font-medium text-right">{activeClass.name}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Состояние ЛКП:</span>
                  <span className="text-white font-medium text-right">{activeCondition.name}</span>
                </div>
              </div>

              {/* Itemized List */}
              <div className="mt-4 space-y-3 max-h-64 overflow-y-auto pr-1">
                {selectedItems.length === 0 ? (
                  <div className="py-6 text-center text-xs text-[#808892]">
                    Отметьте нужные услуги слева, чтобы увидеть точный расчёт в белорусских рублях.
                  </div>
                ) : (
                  <>
                    {selectedItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-3 text-xs"
                      >
                        <span className="text-[#D5DBE2] leading-snug">{item.name}</span>
                        <span className="font-mono text-white whitespace-nowrap">
                          {formatByn(getAdjustedPrice(item.basePriceByn))}
                        </span>
                      </div>
                    ))}
                    {effectivePrepAddon > 0 && (
                      <div className="flex items-start justify-between gap-3 text-xs">
                        <span className="text-[#9AA1AA] leading-snug">
                          Подготовка ЛКП ({activeCondition.name})
                        </span>
                        <span className="font-mono text-[#DCE1E7] whitespace-nowrap">
                          {formatByn(effectivePrepAddon)}
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Discount Status Banner */}
              {selectedItems.length > 0 && (
                <div
                  className={`mt-5 rounded-xl p-3.5 border text-xs ${
                    qualifiesForDiscount
                      ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-200'
                      : 'bg-[#D48B44]/10 border-[#D48B44]/25 text-[#F0D6B8]'
                  }`}
                >
                  {qualifiesForDiscount ? (
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium">Комплексная выгода −10%:</span>
                      <span className="font-mono font-semibold text-emerald-300">
                        −{formatByn(discountByn)}
                      </span>
                    </div>
                  ) : (
                    <span>
                      Добавьте ещё 1 основную услугу (PPF, керамика, полировка или химчистка),
                      чтобы активировать скидку <strong>−10%</strong>.
                    </span>
                  )}
                </div>
              )}

              {/* Totals */}
              <div className="mt-5 pt-5 border-t border-white/[0.08]">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm text-[#9AA1AA]">Итого ориентировочно:</span>
                  <div className="text-right">
                    {discountByn > 0 && (
                      <div className="font-mono text-xs text-[#7C8590] line-through">
                        {formatByn(subtotalByn)}
                      </div>
                    )}
                    <div className="font-mono text-2xl sm:text-3xl font-semibold text-white">
                      {formatByn(totalByn)}
                    </div>
                  </div>
                </div>

                {estimatedDays > 0 && (
                  <div className="mt-3 flex items-center justify-between text-xs text-[#9AA1AA]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#D48B44]" />
                      Срок в студии:
                    </span>
                    <span className="font-mono text-white">
                      ~ {estimatedDays}{' '}
                      {estimatedDays === 1 ? 'день' : estimatedDays < 5 ? 'дня' : 'дней'}
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleBookClick}
                  className="cursor-pointer mt-6 w-full py-4 px-5 rounded-xl bg-[#D48B44] hover:bg-[#E7A460] text-[#0A0B0D] font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-[0_14px_36px_-10px_rgba(212,139,68,0.45)]"
                >
                  <span>Зафиксировать расчёт и записаться</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[#848C96]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D48B44]" />
                  <span>Оплата BYN • Карты • Безнал для юрлиц • Халва</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
