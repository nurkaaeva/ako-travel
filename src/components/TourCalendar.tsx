'use client';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { tours } from '@/data/tours';
import { getMonthFromDate, formatDate } from '@/lib/utils';
import FadeIn from './FadeIn';

export default function TourCalendar() {
  const t = useTranslations('calendar');
  const locale = useLocale() as 'ru' | 'kk' | 'en';

  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  const toursByMonth = months.map((m) => ({
    month: m,
    tours: tours.filter((tour) => getMonthFromDate(tour.startDate) === m),
  })).filter((m) => m.tours.length > 0);

  return (
    <section className="py-16 bg-[#FAF7F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <FadeIn>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#14213D] mb-1">
            {t('title')} 🗓️
          </h2>
          <p className="text-gray-500">{t('subtitle')}</p>
        </FadeIn>
      </div>

      <div className="px-4 sm:px-6">
        <div className="flex gap-4 overflow-x-auto snap-scroll pb-4" style={{ WebkitOverflowScrolling: 'touch' }}>
          {toursByMonth.map(({ month, tours: monthTours }, idx) => (
            <FadeIn key={month} delay={idx * 0.05} className="flex-shrink-0 w-56 snap-start">
              <div className="bg-white rounded-2xl p-4 shadow-sm h-full">
                <div className="text-xs font-bold text-[#1FB5A8] uppercase tracking-wider mb-3">
                  {(t as (key: string) => string)(`months.${month}`)}
                </div>
                <div className="space-y-2">
                  {monthTours.map((tour) => (
                    <Link
                      key={tour.slug}
                      href={`/${locale}/tours/${tour.slug}`}
                      className="block bg-[#FAF7F2] hover:bg-[#1FB5A8]/10 rounded-xl p-2.5 transition-colors group"
                    >
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-base">{tour.flag}</span>
                        <span className="font-heading font-bold text-xs text-[#14213D] line-clamp-1 group-hover:text-[#1FB5A8] transition-colors">
                          {tour.title[locale]}
                        </span>
                      </div>
                      <div className="text-xs text-gray-400">
                        {formatDate(tour.startDate, locale)} · {tour.duration}д
                      </div>
                      {tour.region === 'kpop' && (
                        <span className="inline-block mt-1 text-[10px] font-bold text-white bg-[#E91E63] px-1.5 py-0.5 rounded-full">K-POP</span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
