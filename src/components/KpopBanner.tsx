import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { tours } from '@/data/tours';
import PriceTag from './PriceTag';
import { formatDateRange } from '@/lib/utils';
import FadeIn from './FadeIn';

export default function KpopBanner() {
  const t = useTranslations('kpop');
  const locale = useLocale() as 'ru' | 'kk' | 'en';
  const tn = useTranslations('tours');

  const featuredKpop = tours.find((t) => t.slug === 'bts-seoul-busan')!;

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=1400&q=80"
          alt="K-pop Seoul"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#E91E63]/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-10 items-center">
          <FadeIn className="flex-1 text-white">
            <div className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full mb-4">
              🎤 K-POP TOUR
            </div>
            <h2 className="font-heading font-bold mb-3" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              {t('sectionTitle')}
            </h2>
            <p className="text-white/80 text-lg mb-6">{t('subtitle')}</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[t('why1'), t('why2'), t('why3'), t('why4')].map((why, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-white/90">
                  <span className="text-white mt-0.5">✅</span>
                  {why}
                </div>
              ))}
            </div>

            <Link
              href={`/${locale}/kpop`}
              className="inline-block bg-white text-[#E91E63] font-bold px-8 py-4 rounded-full hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              {t('cta')} →
            </Link>
          </FadeIn>

          {/* Featured tour card */}
          <FadeIn delay={0.15} className="w-full max-w-sm">
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative h-44">
                <Image
                  src={featuredKpop.cover}
                  alt={featuredKpop.title[locale]}
                  fill
                  sizes="400px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute top-3 left-3 bg-[#E91E63] text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  🎤 BTS TOUR
                </span>
                {featuredKpop.spotsLeft && (
                  <span className="absolute top-3 right-3 bg-[#FF5E5B] text-white text-xs font-bold px-2.5 py-1 rounded-full">
                    🔥 {featuredKpop.spotsLeft} места
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-heading font-bold text-[#14213D] text-base mb-1">
                  {featuredKpop.title[locale]}
                </h3>
                <p className="text-xs text-gray-500 mb-3">
                  {formatDateRange(featuredKpop.startDate, featuredKpop.endDate, locale)} · {featuredKpop.duration} дней
                </p>
                <div className="flex items-center justify-between">
                  <PriceTag
                    priceKZT={featuredKpop.priceKZT}
                    priceUSD={featuredKpop.priceUSD}
                    oldPriceKZT={featuredKpop.oldPriceKZT}
                    variant="kpop"
                    size="sm"
                  />
                  <Link
                    href={`/${locale}/tours/${featuredKpop.slug}`}
                    className="bg-[#E91E63] text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-[#c2185b] transition-colors"
                  >
                    {tn('details')}
                  </Link>
                </div>
                <div className="mt-3 text-xs text-[#2ECC71] font-semibold">
                  ✅ {t('concertIncluded')}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
