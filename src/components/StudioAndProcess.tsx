import React from 'react';
import { Camera, Lock, Thermometer, Award } from 'lucide-react';
import { WORKFLOW_STAGES } from '../data/detailingData';

const STUDIO_PILLARS = [
  {
    icon: Thermometer,
    title: 'Стерильная зона PPF',
    desc: 'Приточно-вытяжная вентиляция, контроль влажности и беспылевой наливной пол для кристальной оклейки без соринок.',
  },
  {
    icon: Lock,
    title: 'Охрана и видео 24/7',
    desc: 'Закрытая тёплая территория на ул. Тимирязева, 65Б с круглосуточным видеонаблюдением и пультовой охраной.',
  },
  {
    icon: Camera,
    title: 'Фотоотчёт в Telegram',
    desc: 'Присылаем фото и видео каждого ключевого этапа: от замера толщиномером до финишной сушки керамики.',
  },
  {
    icon: Award,
    title: 'Сертификация мастеров',
    desc: 'Команда с опытом от 6 лет. Работаем строго с оригинальными плёнками XPEL, SunTek, LLumar и химией Koch-Chemie.',
  },
];

export const StudioAndProcess: React.FC = () => {
  return (
    <section className="relative py-24 sm:py-28 bg-[#0E1014] border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Studio Architecture Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-20">
          {/* Left Studio Photograph */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border border-white/[0.1] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)]">
              <img
                src="./images/studio-minsk.jpg"
                alt="Интерьер детейлинг-студии GRAFiT в Минске на ул. Тимирязева"
                className="w-full h-[320px] sm:h-[440px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E7A460]">
                    Боксы 1–4 • Минск
                  </span>
                  <div className="text-base sm:text-lg font-semibold text-white mt-0.5">
                    320 м² чистого пространства для работы с премиум-авто
                  </div>
                </div>
                <span className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#0A0B0D]/80 backdrop-blur-md text-white border border-white/15">
                  CRI 96+ Lighting
                </span>
              </div>
            </div>
          </div>

          {/* Right Studio Pillars */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[#E7A460] mb-3">
                <span className="w-6 h-[1px] bg-[#D48B44]" />
                Стандарты ателье GRAFiT
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
                Почему владельцы премиум-авто в Минске <span className="text-[#9AA1AA]">выбирают нас</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {STUDIO_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 p-4 rounded-xl bg-[#13161B] border border-white/[0.06]"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#D48B44]/12 border border-[#D48B44]/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#E7A460]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{pillar.title}</h3>
                      <p className="mt-1 text-xs text-[#9AA1AA] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5-Stage Engineering Workflow */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#E7A460]">
                Технологический регламент
              </span>
              <h3 className="font-display text-xl sm:text-3xl font-semibold text-white mt-2">
                5 этапов безупречного результата
              </h3>
            </div>
            <span className="font-mono text-xs text-[#8A929B]">
              Без спешки • Контроль на каждом шаге
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {WORKFLOW_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="relative rounded-2xl bg-[#12151A] border border-white/[0.07] hover:border-[#D48B44]/35 p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-2xl font-semibold text-[#D48B44]">
                      {stage.step}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-white/[0.04] text-[#B7BFC8] border border-white/[0.07]">
                      {stage.metric}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-white leading-snug">
                    {stage.title}
                  </h4>
                  <p className="mt-2 text-xs text-[#9199A3] leading-relaxed">
                    {stage.description}
                  </p>
                </div>
                <div className="h-[2px] w-10 bg-gradient-to-r from-[#D48B44] to-transparent rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
