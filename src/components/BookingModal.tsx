import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Car,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Phone,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { CalculatorSummary } from './PriceCalculator';
import { STUDIO_INFO, formatByn } from '../data/detailingData';
import {
  PHONE_PREFIX,
  nextPhoneValue,
  validateBelarusPhone,
} from '../utils/phone';
import { submitNetlifyForm } from '../utils/netlifyForms';

export type BookingSource = 'general' | 'inspection' | 'calculator' | 'project';

export interface BookingContext {
  source: BookingSource;
  summary?: CalculatorSummary;
  projectNote?: string;
  projectPriceByn?: number;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  context: BookingContext;
}

/** Имена форм должны совпадать с public/__forms.html */
const FORM_META: Record<
  BookingSource,
  { formName: string; requestType: string; title: string; subtitle: string; submit: string }
> = {
  general: {
    formName: 'booking',
    requestType: 'Запись в студию',
    title: 'Записаться в студию',
    subtitle: 'Оставьте контакты — мастер перезвонит, ответит на вопросы и подберёт удобное время.',
    submit: 'Записаться',
  },
  inspection: {
    formName: 'free-inspection',
    requestType: 'Бесплатный осмотр ЛКП',
    title: 'Бесплатный осмотр ЛКП',
    subtitle:
      'Замерим толщину лака в 40+ точках, покажем состояние кузова под светом Scangrip и подберём защиту. Бесплатно.',
    submit: 'Записаться на осмотр',
  },
  calculator: {
    formName: 'calculator-booking',
    requestType: 'Запись по расчёту калькулятора',
    title: 'Записаться по расчёту',
    subtitle: 'Выбранные услуги и сумма уже добавлены в заявку. Осталось оставить контакты.',
    submit: 'Отправить расчёт и записаться',
  },
  project: {
    formName: 'similar-project',
    requestType: 'Запрос похожего проекта',
    title: 'Хочу такой же комплекс',
    subtitle: 'Мастер рассчитает аналогичный комплекс работ для вашего автомобиля.',
    submit: 'Отправить запрос',
  },
};

const CONTACT_CHANNELS = ['Звонок', 'Telegram', 'Viber'] as const;
const VISIT_SLOTS = ['Ближайшее окно', 'На этой неделе', 'Выходные'] as const;

type FieldErrors = Partial<Record<'name' | 'phone' | 'car', string>>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

const inputBase =
  'w-full pl-10 pr-3.5 py-3 rounded-xl bg-[#0B0D10] border focus:outline-none text-sm text-white placeholder:text-[#5B636D] transition-colors';
const inputBorder = (hasError: boolean) =>
  hasError ? 'border-rose-400/70 focus:border-rose-400' : 'border-white/[0.1] focus:border-[#D48B44]';

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, context }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carModel, setCarModel] = useState('');
  const [comment, setComment] = useState('');
  const [channel, setChannel] = useState<(typeof CONTACT_CHANNELS)[number]>('Звонок');
  const [slot, setSlot] = useState<(typeof VISIT_SLOTS)[number]>('Ближайшее окно');
  const [botField, setBotField] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const carRef = useRef<HTMLInputElement>(null);

  // Новый показ окна — новая заявка
  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setErrors({});
    }
  }, [isOpen, context]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const meta = FORM_META[context.source];
  const summary =
    context.source === 'calculator' && context.summary && context.summary.selectedServiceNames.length > 0
      ? context.summary
      : null;
  const hasProject = context.source === 'project' && Boolean(context.projectNote);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = 'Укажите ваше имя.';
    const phoneError = validateBelarusPhone(phone);
    if (phoneError) next.phone = phoneError;
    if (carModel.trim().length < 2) next.car = 'Укажите марку и модель автомобиля.';
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (nextErrors.name) return nameRef.current?.focus();
    if (nextErrors.phone) return phoneRef.current?.focus();
    if (nextErrors.car) return carRef.current?.focus();

    setStatus('submitting');
    try {
      await submitNetlifyForm(meta.formName, {
        'bot-field': botField,
        subject: `GRAFiT: ${meta.requestType} — ${name.trim()}`,
        'request-type': meta.requestType,
        name: name.trim(),
        phone,
        car: carModel.trim(),
        channel,
        slot,
        comment: comment.trim(),
        'vehicle-class': summary?.vehicleClassName ?? '',
        'paint-condition': summary?.paintConditionName ?? '',
        services: summary ? summary.selectedServiceNames.join('; ') : '',
        discount: summary && summary.discountByn > 0 ? formatByn(summary.discountByn) : '',
        total: summary ? formatByn(summary.totalByn) : '',
        days: summary && summary.estimatedDays > 0 ? `~${summary.estimatedDays}` : '',
        project: hasProject
          ? `${context.projectNote}${context.projectPriceByn ? ` (~${formatByn(context.projectPriceByn)})` : ''}`
          : '',
      });
      setStatus('success');
      setComment('');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-t-2xl sm:rounded-2xl bg-[#121418] border border-white/[0.12] shadow-[0_36px_90px_-16px_rgba(0,0,0,0.95)] overflow-hidden max-h-[94vh] sm:max-h-[92vh] flex flex-col"
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D48B44] to-transparent shrink-0" />

        <button
          type="button"
          aria-label="Закрыть окно записи"
          onClick={onClose}
          className="cursor-pointer absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-[#C5CCD4] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-7 overflow-y-auto overscroll-contain">
          {status === 'success' ? (
            <div className="py-4 text-center space-y-5" role="status" aria-live="polite">
              <div className="relative w-20 h-20 mx-auto">
                <span className="absolute inset-0 rounded-full bg-emerald-400/20 animate-ping" />
                <div className="relative w-20 h-20 rounded-full bg-emerald-500/12 border border-emerald-400/40 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                </div>
              </div>

              <div>
                <h3 id="booking-title" className="font-display text-2xl font-semibold text-white">
                  Спасибо!
                </h3>
                <p className="mt-2 text-base text-[#D5DBE2] leading-relaxed">
                  Ваша заявка принята, мастер свяжется с вами в течение 10 минут.
                </p>
                <p className="mt-2 text-xs text-[#8E96A0]">
                  Мы позвоним или напишем на номер{' '}
                  <span className="font-mono text-white whitespace-nowrap">{phone}</span>
                  {channel !== 'Звонок' && (
                    <>
                      {' '}в <strong className="text-white">{channel}</strong>
                    </>
                  )}
                  .
                </p>
              </div>

              <div className="rounded-xl bg-[#0B0D10] border border-white/[0.08] p-4 text-left space-y-2 text-xs">
                <Row label="Заявка" value={meta.requestType} />
                <Row label="Автомобиль" value={carModel} />
                <Row label="Желаемое время" value={slot} />
                {summary && (
                  <>
                    <Row label="Услуги" value={summary.selectedServiceNames.join(', ')} />
                    <div className="flex justify-between gap-3 pt-2 border-t border-white/[0.07]">
                      <span className="text-[#868E98]">Итого по расчёту:</span>
                      <span className="font-mono font-semibold text-[#E7A460] whitespace-nowrap">
                        {formatByn(summary.totalByn)}
                      </span>
                    </div>
                  </>
                )}
                <Row label="Адрес студии" value={STUDIO_INFO.address} />
              </div>

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer w-full py-3.5 rounded-xl bg-[#D48B44] hover:bg-[#E7A460] text-[#0A0B0D] font-semibold text-sm transition-colors"
              >
                Отлично, вернуться на сайт
              </button>
            </div>
          ) : (
            <>
              <div className="pr-10">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E7A460]">
                  {meta.requestType}
                </span>
                <h3
                  id="booking-title"
                  className="font-display text-xl sm:text-2xl font-semibold text-white mt-1 break-words"
                >
                  {meta.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#9AA1AA]">{meta.subtitle}</p>
              </div>

              {summary && (
                <div className="mt-5 rounded-xl bg-[#0B0D10] border border-[#D48B44]/35 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#E7A460] font-mono uppercase">Ваш расчёт</span>
                    <span className="font-mono text-base font-semibold text-white whitespace-nowrap">
                      {formatByn(summary.totalByn)}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#9AA1AA]">
                    {summary.vehicleClassName} • ЛКП: {summary.paintConditionName}
                  </div>
                  <ul className="space-y-1.5">
                    {summary.selectedServiceNames.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-xs text-[#D5DBE2]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E7A460] shrink-0 mt-px" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  {summary.discountByn > 0 && (
                    <div className="text-[11px] text-emerald-400">
                      Включена комплексная скидка −10% (−{formatByn(summary.discountByn)})
                    </div>
                  )}
                </div>
              )}

              {hasProject && (
                <div className="mt-5 rounded-xl bg-[#0B0D10] border border-[#D48B44]/35 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase text-[#E7A460]">
                      Ориентир по проекту
                    </div>
                    <div className="text-xs sm:text-sm text-white font-medium mt-0.5 break-words">
                      {context.projectNote}
                    </div>
                  </div>
                  {context.projectPriceByn ? (
                    <div className="font-mono text-sm font-semibold text-white whitespace-nowrap">
                      ~ {formatByn(context.projectPriceByn)}
                    </div>
                  ) : null}
                </div>
              )}

              <form
                name={meta.formName}
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                noValidate
                onSubmit={handleSubmit}
                className="mt-5 space-y-4"
              >
                <input type="hidden" name="form-name" value={meta.formName} />
                <p className="hidden" aria-hidden="true">
                  <label>
                    Не заполняйте это поле:{' '}
                    <input
                      name="bot-field"
                      tabIndex={-1}
                      autoComplete="off"
                      value={botField}
                      onChange={(e) => setBotField(e.target.value)}
                    />
                  </label>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <Field id="booking-name" label="Ваше имя" error={errors.name}>
                    <User className="w-4 h-4 text-[#707882] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="booking-name"
                      ref={nameRef}
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Как к вам обращаться"
                      value={name}
                      maxLength={60}
                      aria-invalid={Boolean(errors.name)}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      className={`${inputBase} ${inputBorder(Boolean(errors.name))}`}
                    />
                  </Field>

                  <Field id="booking-phone" label="Телефон" error={errors.phone}>
                    <Phone className="w-4 h-4 text-[#707882] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="booking-phone"
                      ref={phoneRef}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+375 (__) ___-__-__"
                      value={phone}
                      aria-invalid={Boolean(errors.phone)}
                      onFocus={() => {
                        if (!phone) setPhone(PHONE_PREFIX);
                      }}
                      onBlur={() => {
                        if (phone === PHONE_PREFIX) setPhone('');
                      }}
                      onChange={(e) => {
                        setPhone(nextPhoneValue(phone || PHONE_PREFIX, e.target.value));
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      className={`${inputBase} font-mono ${inputBorder(Boolean(errors.phone))}`}
                    />
                  </Field>
                </div>

                <Field id="booking-car" label="Марка и модель автомобиля" error={errors.car}>
                  <Car className="w-4 h-4 text-[#707882] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="booking-car"
                    ref={carRef}
                    name="car"
                    type="text"
                    placeholder="Например: BMW X5 2023"
                    value={carModel}
                    maxLength={80}
                    aria-invalid={Boolean(errors.car)}
                    onChange={(e) => {
                      setCarModel(e.target.value);
                      if (errors.car) setErrors((p) => ({ ...p, car: undefined }));
                    }}
                    className={`${inputBase} ${inputBorder(Boolean(errors.car))}`}
                  />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <span className="block text-xs text-[#A3ABB5] mb-1.5">Удобный способ связи</span>
                    <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Способ связи">
                      {CONTACT_CHANNELS.map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          role="radio"
                          aria-checked={channel === ch}
                          onClick={() => setChannel(ch)}
                          className={`cursor-pointer py-2.5 px-1 rounded-lg text-xs font-medium border transition-colors ${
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
                    <label
                      htmlFor="booking-slot"
                      className="text-xs text-[#A3ABB5] mb-1.5 flex items-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#D48B44]" />
                      Когда удобно приехать
                    </label>
                    <select
                      id="booking-slot"
                      name="slot"
                      value={slot}
                      onChange={(e) => setSlot(e.target.value as (typeof VISIT_SLOTS)[number])}
                      className="w-full py-2.5 px-3 rounded-lg bg-[#0B0D10] border border-white/[0.1] focus:border-[#D48B44] focus:outline-none text-sm text-white"
                    >
                      {VISIT_SLOTS.map((s) => (
                        <option key={s} value={s} className="bg-[#121418]">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <Field id="booking-comment" label="Комментарий (необязательно)">
                  <MessageSquare className="w-4 h-4 text-[#707882] absolute left-3.5 top-3.5" />
                  <textarea
                    id="booking-comment"
                    name="comment"
                    rows={2}
                    maxLength={1000}
                    placeholder="Пожелания, вопросы, удобное время для звонка"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className={`${inputBase} ${inputBorder(false)} resize-none`}
                  />
                </Field>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-500/10 p-3.5 text-xs text-rose-200"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-px text-rose-300" />
                    <span>
                      Не удалось отправить заявку. Проверьте интернет и попробуйте ещё раз или
                      позвоните нам:{' '}
                      <a href={STUDIO_INFO.phoneHref} className="font-mono text-white underline whitespace-nowrap">
                        {STUDIO_INFO.phoneDisplay}
                      </a>
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="cursor-pointer w-full py-4 rounded-xl bg-[#D48B44] hover:bg-[#E7A460] disabled:opacity-70 disabled:cursor-wait text-[#0A0B0D] font-semibold text-sm transition-all shadow-[0_14px_36px_-10px_rgba(212,139,68,0.45)] inline-flex items-center justify-center gap-2"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Отправляем…
                    </>
                  ) : (
                    meta.submit
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#7D8590] text-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D48B44] shrink-0" />
                  <span>Без спама • Консультация и замер ЛКП бесплатны</span>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const Field: React.FC<{
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}> = ({ id, label, error, children }) => (
  <div>
    <label htmlFor={id} className="block text-xs text-[#A3ABB5] mb-1.5">
      {label}
    </label>
    <div className="relative">{children}</div>
    {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
  </div>
);

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex justify-between gap-3">
    <span className="text-[#868E98] shrink-0">{label}:</span>
    <span className="text-white font-medium text-right break-words min-w-0">{value}</span>
  </div>
);
