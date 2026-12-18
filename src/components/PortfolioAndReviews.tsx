import React, { useState } from 'react';
import { ArrowUpRight, Check, Clock, Star, X } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  CLIENT_REVIEWS,
  PortfolioProject,
  formatByn,
} from '../data/detailingData';

interface PortfolioAndReviewsProps {
  onRequestSimilar: (projectTitle: string, priceByn: number) => void;
}

type FilterKey = 'all' | 'ppf' | 'ceramic' | 'interior';

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'Все проекты' },
  { key: 'ppf', label: 'Оклейка PPF' },
  { key: 'ceramic', label: 'Полировка + Керамика' },
  { key: 'interior', label: 'Салон и кожа' },
];

export const PortfolioAndReviews: React.FC<PortfolioAndReviewsProps> = ({
  onRequestSimilar,
}) => {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const visibleProjects =
    filter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="relative py-24 sm:py-28 bg-[#0A0B0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Portfolio Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[#E7A460] mb-3">
              <span className="w-6 h-[1px] bg-[#D48B44]" />
              Портфолио работ
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
              Реализованные проекты <span className="text-[#9AA1AA]">в Минске</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => {
              const active = f.key === filter;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`cursor-pointer px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
                    active
                      ? 'bg-[#D48B44] text-[#0A0B0D] border-[#D48B44] font-semibold'
                      : 'bg-[#121418] text-[#A8B0BA] border-white/[0.08] hover:border-white/20 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="atelier-card group cursor-pointer rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#121417]">
                <img
                  src={project.image}
                  alt={project.carModel}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-[#111317]/25 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-lg bg-[#0A0B0D]/80 backdrop-blur-md text-[#E7A460] border border-white/10">
                    {project.categoryLabel}
                  </span>
                  <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-[#0A0B0D]/75 backdrop-blur-md text-white border border-white/10">
                    {project.year}
                  </span>
                </div>

                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                      {project.carModel}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#C4CBD3] mt-1 line-clamp-1">
                      {project.workSummary}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white group-hover:bg-[#D48B44] group-hover:text-[#0A0B0D] group-hover:border-[#D48B44] transition-all shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.materials.map((mat) => (
                    <span
                      key={mat}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] text-[#AEB6C0] border border-white/[0.06]"
                    >
                      {mat}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 ml-auto">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#8E96A0]">
                    <Clock className="w-3.5 h-3.5 text-[#D48B44]" />
                    {project.days}
                  </span>
                  <span className="font-mono text-base font-semibold text-white">
                    {formatByn(project.priceByn)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Verified Minsk Reviews */}
        <div className="mt-24 pt-16 border-t border-white/[0.07]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#E7A460]">
                Репутация в Минске
              </span>
              <h3 className="font-display text-xl sm:text-3xl font-semibold text-white mt-2">
                Отзывы владельцев автомобилей
              </h3>
            </div>
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#12151A] border border-white/[0.08]">
              <div className="flex items-center gap-0.5 text-[#E7A460]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#E7A460]" />
                ))}
              </div>
              <span className="font-mono text-sm font-semibold text-white">
                5.0
              </span>
              <span className="text-xs text-[#8E96A0]">Яндекс Карты • 118 отзывов</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CLIENT_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="rounded-2xl bg-[#111317] border border-white/[0.07] p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5 text-[#E7A460]">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#E7A460]" />
                      ))}
                    </div>
                    <span className="font-mono text-[11px] text-[#7D8590]">
                      {review.date}
                    </span>
                  </div>
                  <p className="text-sm text-[#CDD4DC] leading-relaxed">
                    «{review.text}»
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.07]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{review.author}</span>
                    <span className="font-mono text-xs text-[#E7A460]">
                      {review.car}
                    </span>
                  </div>
                  <div className="text-xs text-[#868E98] mt-1">{review.service}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Detail Inspection Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl bg-[#121418] border border-white/[0.12] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          >
            <div className="relative h-56 sm:h-64 shrink-0">
              <img
                src={activeProject.image}
                alt={activeProject.carModel}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121418] via-[#121418]/20 to-transparent" />
              <button
                type="button"
                aria-label="Закрыть карточку проекта"
                onClick={() => setActiveProject(null)}
                className="cursor-pointer absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0A0B0D]/80 border border-white/15 flex items-center justify-center text-white hover:border-[#D48B44]"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#E7A460]">
                  {activeProject.categoryLabel} • {activeProject.days}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-0.5">
                  {activeProject.carModel}
                </h3>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#8A929B]">
                  Задача владельца
                </div>
                <p className="mt-1.5 text-sm text-[#D6DCE3] leading-relaxed">
                  {activeProject.clientGoal}
                </p>
              </div>

              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#8A929B] mb-2.5">
                  Выполненный комплекс работ
                </div>
                <ul className="space-y-2">
                  {activeProject.details.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-sm text-[#E2E6EB]">
                      <Check className="w-4 h-4 text-[#E7A460] shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeProject.materials.map((m) => (
                  <span
                    key={m}
                    className="font-mono text-xs px-3 py-1 rounded-lg bg-white/[0.05] text-[#C5CCD4] border border-white/10"
                  >
                    {m}
                  </span>
                ))}
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-[#8E96A0]">Итоговая стоимость проекта</div>
                  <div className="font-mono text-2xl font-semibold text-white">
                    {formatByn(activeProject.priceByn)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const title = `${activeProject.carModel} — ${activeProject.categoryLabel}`;
                    const price = activeProject.priceByn;
                    setActiveProject(null);
                    onRequestSimilar(title, price);
                  }}
                  className="cursor-pointer px-6 py-3.5 rounded-xl bg-[#D48B44] hover:bg-[#E7A460] text-[#0A0B0D] font-semibold text-sm transition-colors"
                >
                  Рассчитать такой же комплекс
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
