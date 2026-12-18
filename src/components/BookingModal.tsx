import React, { useEffect, useState } from 'react';
import { CheckCircle2, X, ShieldCheck, Calendar, Car, Phone, User } from 'lucide-react';
import { CalculatorSummary } from './PriceCalculator';
import { STUDIO_INFO, formatByn } from '../data/detailingData';

export interface BookingContext {
  source: 'general' | 'calculator' | 'project';
  summary?: CalculatorSummary;
  projectNote?: string;
  projectPriceByn?: number;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  context: BookingContext;
}

const CONTACT_CHANNELS = ['Звонок', 'Telegram', 'Viber'] as const;
const VISIT_SLOTS = ['Ближайшее окно', 'На этой неделе', 'Выходные'] as const;

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  context,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+375 ');
  const [carModel, setCarModel] = useState('');
  const [channel, setChannel] = useState<(typeof CONTACT_CHANNELS)[number]>('Telegram');
  const [slot, setSlot] = useState<(typeof VISIT_SLOTS)[number]>('На этой неделе');
  const [error, setError] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePhoneChange = (val: string) => {
    // Allow natural typing while keeping +375 friendly
    const cleaned = val.replace(/[^\d+\s()-]/g, '');
    setPhone(cleaned);
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9) {
      setError('Пожалуйста, укажите корректный белорусский номер телефона.');
      return;
    }
    const randomNum = Math.floor(100 + Math.random() * 899);
    setSubmittedCode(`GRF-${randomNum}`);
  };

  const handleResetAndClose = () => {
    setSubmittedCode(null);
    setError('');
    onClose();
  };

  const hasSummary = context.source === 'calculator' && context.summary && context.summary.selectedServiceNames.length > 0;
  const hasProject = context.source === 'project' && context.projectNote;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={handleResetAndClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl bg-[#121418] border border-white/[0.12] shadow-[0_36px_90px_-16px_rgba(0,0,0,0.95)] overflow-hidden max-h-[92vh] flex flex-col"
      >
        {/* Top copper specular border */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D48B44] to-transparent shrink-0" />

        {/* Close Button */}
        <button
          type="button"
          aria-label="Закрыть окно записи"
          onClick={handleResetAndClose}
          className="cursor-pointer absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-[#C5CCD4] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-7 overflow-y-auto">
          {submittedCode ? (
            /* Success Confirmation State */
            <div className="py-4 text-center space-y-5">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/12 border border-emerald-400/35 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              </div>

              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#E7A460]">
                  Заявка № {submittedCode} принята
                </span>
                <h3 className="font-display text-2xl font-semibold text-white mt-2">
                  Ждём вас в GRAFiT!
                </h3>
                <p className="mt-2 text-sm text-[#A9B1BA] leading-relaxed">
                  Старший мастер свяжется с вами в ближайшие 10 минут через{' '}
                  <strong className="text-white">{channel}</strong> по номеру{' '}
                  <span className="font-mono text-white">{phone}</span>, чтобы
                  подтвердить удобное время визита.
                </p>
              </div>

              <div className="rounded-xl bg-[#0B0D10] border border-white/[0.08] p-4 text-left space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[#868E98]">Студия:</span>
                  <span className="text-white font-medium">{STUDIO_INFO.address}</span>
                </div>
                {carModel && (
                  <div className="flex justify-between gap-2">
                    <span className="text-[#868E98]">Автомобиль:</span>
                    <span className="text-white font-medium">{carModel}</span>
                  </div>
                )}
                <div className="flex justify-between gap-2">
                  <span className="text-[#868E98]">Желаемое окно:</span>
                  <span className="text-white font-medium">{slot}</span>
                </div>
                {hasSummary && context.summary && (
                  <div className="flex justify-between gap-2 pt-2 border-t border-white/[0.07]">
                    <span className="text-[#868E98]">Зафиксированный расчёт:</span>
                    <span className="font-mono font-semibold text-[#E7A460]">
                      {formatByn(context.summary.totalByn)}
                    </span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="cursor-pointer w-full py-3.5 rounded-xl bg-[#D48B44] hover:bg-[#E7A460] text-[#0A0B0D] font-semibold text-sm transition-colors"
              >
                Отлично, вернуться на сайт
              </button>
            </div>
          ) : (
            /* Booking Form */
            <>
              <div className="pr-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E7A460]">
                  Запись в студию • Минск
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1">
                  {hasSummary
                    ? 'Зафиксировать расчёт'
                    : hasProject
                    ? 'Запрос похожего проекта'
                    : 'Записаться на осмотр авто'}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#9AA1AA]">
                  Оставьте контакты — мастер проведёт бесплатную диагностику ЛКП и подберёт
                  оптимальный пакет защиты.
                </p>
              </div>

              {/* Prefilled Calculator / Project Context Banner */}
              {hasSummary && context.summary && (
                <div className="mt-5 rounded-xl bg-[#0B0D10] border border-[#D48B44]/35 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#E7A460] font-mono uppercase">
                      Смета из калькулятора
                    </span>
                    <span className="font-mono text-sm font-semibold text-white">
                      {formatByn(context.summary.totalByn)}
                    </span>
                  </div>
                  <div className="text-xs text-[#C5CCD4]">
                    {context.summary.vehicleClassName} • {context.summary.selectedServiceNames.join(', ')}
                  </div>
                  {context.summary.discountByn > 0 && (
                    <div className="text-[11px] text-emerald-400">
                      Включена комплексная скидка −10% (−{formatByn(context.summary.discountByn)})
                    </div>
                  )}
                </div>
              )}

              {hasProject && (
                <div className="mt-5 rounded-xl bg-[#0B0D10] border border-[#D48B44]/35 p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-mono uppercase text-[#E7A460]">
                      Ориентир по проекту
                    </div>
                    <div className="text-xs sm:text-sm text-white font-medium mt-0.5">
                      {context.projectNote}
                    </div>
                  </div>
                  {context.projectPriceByn && (
                    <div className="font-mono text-sm font-semibold text-white whitespace-nowrap">
                      ~ {formatByn(context.projectPriceByn)}
                    </div>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs text-[#A3ABB5] mb-1.5">Ваше имя</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#707882] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="Алексей"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-[#0B0D10] border border-white/[0.1] focus:border-[#D48B44] focus:outline-none text-sm text-white placeholder:text-[#5B636D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#A3ABB5] mb-1.5">Телефон (BY)</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#707882] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        placeholder="+375 (29) 684-55-00"
                        value={phone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-[#0B0D10] border border-white/[0.1] focus:border-[#D48B44] focus:outline-none font-mono text-sm text-white placeholder:text-[#5B636D]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#A3ABB5] mb-1.5">
                    Марка, модель и год автомобиля
                  </label>
                  <div className="relative">
                    <Car className="w-4 h-4 text-[#707882] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Например: BMW X5 G05 2023 или Zeekr 001"
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-[#0B0D10] border border-white/[0.1] focus:border-[#D48B44] focus:outline-none text-sm text-white placeholder:text-[#5B636D]"
                    />
                  </div>
                </div>

                {/* Preferred Channel + Visit Window */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs text-[#A3ABB5] mb-1.5">
                      Удобный способ связи
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {CONTACT_CHANNELS.map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => setChannel(ch)}
                          className={`cursor-pointer py-2 px-2 rounded-lg text-xs font-medium border transition-colors ${
                            channel === ch
                              ? 'bg-[#D48B44]/15 border-[#D48B44] text-[#F1D5B4]'
                              : 'bg-[#0B0D10] border-white/[0.08] text-[#9AA1AA] hover:text-white'
                          }`}
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#A3ABB5] mb-1.5 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#D48B44]" />
                      Когда удобно приехать
                    </label>
                    <select
                      value={slot}
                      onChange={(e) => setSlot(e.target.value as (typeof VISIT_SLOTS)[number])}
                      className="w-full py-2.5 px-3 rounded-lg bg-[#0B0D10] border border-white/[0.1] focus:border-[#D48B44] focus:outline-none text-xs text-white"
                    >
                      {VISIT_SLOTS.map((s) => (
                        <option key={s} value={s} className="bg-[#121418]">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {error && <p className="text-xs text-rose-400">{error}</p>}

                <button
                  type="submit"
                  className="cursor-pointer w-full py-4 rounded-xl bg-[#D48B44] hover:bg-[#E7A460] text-[#0A0B0D] font-semibold text-sm transition-all shadow-[0_14px_36px_-10px_rgba(212,139,68,0.45)]"
                >
                  Отправить заявку в студию
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#7D8590]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D48B44]" />
                  <span>Без спама • Консультация и замер ЛКП абсолютно бесплатны</span>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
