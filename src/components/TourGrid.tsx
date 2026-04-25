'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { tours } from '@/data/tours';
import TourCard from './TourCard';
import FadeIn from './FadeIn';

export default function TourGrid() {
  const t = useTranslations('tours');
  const locale = useLocale();
  const [filter, setFilter] = useState<'all' | 'asia' | 'europe' | 'kpop'>('all');

  const filters = [
    { key: 'all', label: t('filterAll') },
    { key: 'asia', label: t('filterAsia') },
    { key: 'europe', label: t('filterEurope') },
    { key: 'kpop', label: t('filterKpop') },
  ] as const;

  const filtered = filter === 'all' ? tours : tours.filter((t) => t.region === filter);

  return (
    <section className="py-16 sm:py-20 bg-white" id="tours">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#14213D]">
                {t('sectionTitle')} 🌍
              </h2>
              <p className="text-gray-500 mt-1">{t('subtitle')}</p>
            </div>
          </div>

          {/* Filter chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all min-h-[40px] ${
                  filter === f.key
                    ? 'bg-[#14213D] text-white'
                    : 'bg-[#FAF7F2] text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((tour, i) => (
            <FadeIn key={tour.slug} delay={i * 0.07}>
              <TourCard tour={tour} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="text-center mt-10">
            <Link
              href={`/${locale}/tours`}
              className="inline-block border-2 border-[#1FB5A8] text-[#1FB5A8] font-bold px-8 py-3 rounded-full hover:bg-[#1FB5A8] hover:text-white transition-all"
            >
              {t('cta')} →
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
