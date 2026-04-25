import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getTranslations, getLocale } from 'next-intl/server';
import { ChevronDown, Calendar, Users, MapPin, Clock } from 'lucide-react';
import { getTourBySlug, tours } from '@/data/tours';
import PriceTag from '@/components/PriceTag';
import IncludedList from '@/components/IncludedList';
import TourCard from '@/components/TourCard';
import FadeIn from '@/components/FadeIn';
import { formatDateRange } from '@/lib/utils';

export async function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) return {};
  return {
    title: `${tour.title[locale as 'ru' | 'kk' | 'en']} | Акерке`,
    openGraph: { images: [tour.coverDesktop] },
  };
}

export default async function TourPage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params;
  const lang = locale as 'ru' | 'kk' | 'en';
  const tour = getTourBySlug(slug);
  if (!tour) notFound();

  const t = await getTranslations({ locale, namespace: 'tours' });

  const similar = tours.filter((tr) => tr.slug !== slug && tr.region === tour.region).slice(0, 3);

  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="relative h-72 sm:h-96 lg:h-[500px] overflow-hidden">
        <Image
          src={tour.coverDesktop}
          alt={tour.title[lang]}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-white/90 text-[#14213D] text-xs font-bold px-3 py-1.5 rounded-full">
              {tour.flag} {tour.country}
            </span>
            {tour.region === 'kpop' && (
              <span className="bg-[#E91E63] text-white text-xs font-bold px-3 py-1.5 rounded-full">🎤 K-POP</span>
            )}
          </div>
          <h1 className="font-heading font-bold text-white text-2xl sm:text-4xl mb-2">{tour.title[lang]}</h1>
          <div className="flex flex-wrap gap-4 text-white/80 text-sm">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{formatDateRange(tour.startDate, tour.endDate, locale)}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{t('duration', { days: tour.duration })}</span>
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{t('groupSize', { size: tour.groupSize })}</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{t('departure', { city: tour.departureCity })}</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left content */}
          <div className="flex-1 min-w-0">
            <FadeIn>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">{tour.shortDescription[lang]}</p>

              {/* Highlights */}
              <h2 className="font-heading font-bold text-xl text-[#14213D] mb-4">{t('included')}</h2>
              <IncludedList items={tour.highlights[lang]} />
            </FadeIn>

            {/* Itinerary */}
            <FadeIn delay={0.1}>
              <h2 className="font-heading font-bold text-xl text-[#14213D] mb-4 mt-10">{t('itinerary')}</h2>
              <div className="space-y-3">
                {tour.itinerary.map((day) => (
                  <details key={day.day} className="group bg-[#FAF7F2] rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-4 cursor-pointer list-none min-h-[56px]">
                      <div className="flex items-center gap-3">
                        <span className="bg-[#1FB5A8] text-white text-xs font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                          {day.day}
                        </span>
                        <span className="font-semibold text-[#14213D] text-sm sm:text-base">{day.title[lang]}</span>
                      </div>
                      <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0" />
                    </summary>
                    <div className="px-4 pb-4 text-gray-600 text-sm leading-relaxed pl-[52px]">
                      {day.description[lang]}
                    </div>
                  </details>
                ))}
              </div>
            </FadeIn>

            {/* Included / Not included */}
            <FadeIn delay={0.15}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                <div>
                  <h2 className="font-heading font-bold text-xl text-[#14213D] mb-4">{t('included')}</h2>
                  <IncludedList items={tour.included[lang]} />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-xl text-[#14213D] mb-4">{t('notIncluded')}</h2>
                  <ul className="space-y-1">
                    {tour.notIncluded[lang].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-gray-400 mt-0.5 flex-shrink-0">✗</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>

            {/* Gallery */}
            {tour.gallery.length > 0 && (
              <FadeIn delay={0.2}>
                <h2 className="font-heading font-bold text-xl text-[#14213D] mb-4 mt-10">{t('gallery')}</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {tour.gallery.map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                      <Image src={img} alt="" fill sizes="300px" className="object-cover hover:scale-105 transition-transform duration-300" />
                    </div>
                  ))}
                </div>
              </FadeIn>
            )}
          </div>

          {/* Sticky sidebar — desktop */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="lg:sticky lg:top-20">
              <div className="bg-white border border-gray-100 rounded-2xl shadow-lg p-6">
                <PriceTag
                  priceKZT={tour.priceKZT}
                  priceUSD={tour.priceUSD}
                  oldPriceKZT={tour.oldPriceKZT}
                  variant={tour.region === 'kpop' ? 'kpop' : 'coral'}
                  size="lg"
                />
                <div className="mt-4 space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#1FB5A8]" />{formatDateRange(tour.startDate, tour.endDate, locale)}</div>
                  <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#1FB5A8]" />{tour.duration} дней</div>
                  <div className="flex items-center gap-2"><Users className="w-4 h-4 text-[#1FB5A8]" />до {tour.groupSize} человек</div>
                  {tour.spotsLeft && (
                    <div className="flex items-center gap-2 text-[#FF5E5B] font-semibold">
                      🔥 Осталось {tour.spotsLeft} мест
                    </div>
                  )}
                </div>
                <Link
                  href={`/${locale}/custom`}
                  className="block mt-6 bg-[#1FB5A8] text-white font-bold text-center py-4 rounded-full hover:bg-[#18a098] transition-colors min-h-[52px] flex items-center justify-center"
                >
                  {t('book')} →
                </Link>
                {tour.region === 'kpop' && (
                  <p className="text-xs text-[#2ECC71] font-semibold mt-3 text-center">✅ Билет на концерт включён</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Similar tours */}
        {similar.length > 0 && (
          <FadeIn delay={0.1}>
            <div className="mt-16">
              <h2 className="font-heading font-bold text-2xl text-[#14213D] mb-6">{t('similar')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {similar.map((tr) => <TourCard key={tr.slug} tour={tr} />)}
              </div>
            </div>
          </FadeIn>
        )}
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 px-4 py-3 flex items-center justify-between gap-4 shadow-lg">
        <PriceTag priceKZT={tour.priceKZT} priceUSD={tour.priceUSD} variant={tour.region === 'kpop' ? 'kpop' : 'coral'} size="sm" />
        <Link
          href={`/${locale}/custom`}
          className="bg-[#1FB5A8] text-white font-bold px-6 py-3 rounded-full hover:bg-[#18a098] transition-colors min-h-[48px] flex items-center whitespace-nowrap"
        >
          {t('book')} →
        </Link>
      </div>
      <div className="lg:hidden h-20" />
    </div>
  );
}
