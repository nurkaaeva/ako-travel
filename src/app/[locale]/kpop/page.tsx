import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { tours } from '@/data/tours';
import TourCard from '@/components/TourCard';
import FadeIn from '@/components/FadeIn';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('kpopTitle') };
}

export default async function KpopPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'kpop' });

  const kpopTours = tours.filter((t) => t.region === 'kpop');

  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=1400&q=80"
            alt="K-pop Seoul"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#E91E63]/80" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center text-white">
          <FadeIn>
            <h1 className="font-heading font-bold mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
              {t('pageTitle')}
            </h1>
            <p className="text-white/80 text-lg mb-4">{t('pageSubtitle')}</p>
            <p className="text-white/70">{t('pageDescription')}</p>
          </FadeIn>
        </div>
      </div>

      {/* Why section */}
      <div className="bg-[#FAF7F2] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <h2 className="font-heading font-bold text-2xl text-[#14213D] mb-8">{t('whyTitle')}</h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[t('why1'), t('why2'), t('why3'), t('why4')].map((why, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className="text-2xl mb-3">{'🎤🎵🛍️💜'[i]}</div>
                  <p className="text-gray-700 text-sm">{why}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Tours grid */}
      <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <h2 className="font-heading font-bold text-2xl text-[#14213D] mb-8">🎤 K-pop турлар</h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kpopTours.map((tour, i) => (
            <FadeIn key={tour.slug} delay={i * 0.1}>
              <TourCard tour={tour} />
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
