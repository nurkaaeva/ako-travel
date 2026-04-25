import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import InstagramIcon from '@/components/InstagramIcon';
import FadeIn from '@/components/FadeIn';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('aboutTitle') };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about_page' });

  const stats = [
    { value: '30+', label: t('statsLabel1') },
    { value: '200+', label: t('statsLabel2') },
    { value: '15+', label: t('statsLabel3') },
  ];

  return (
    <div className="pt-24 pb-16">
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-16">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <FadeIn className="w-full max-w-md mx-auto lg:mx-0 flex-shrink-0">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1530577197743-7adf14294584?w=700&q=80"
                alt="Акерке Каниева"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex-1">
            <div className="text-[#1FB5A8] font-semibold text-sm mb-2 uppercase tracking-wider">
              {t('subtitle')}
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-[#14213D] mb-6">
              {t('title')}
            </h1>

            <div className="space-y-4 text-gray-600 leading-relaxed mb-6">
              <p>{t('bio1')}</p>
              <p>{t('bio2')}</p>
              <p>{t('bio3')}</p>
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              {stats.map((s) => (
                <div key={s.label} className="bg-[#FAF7F2] rounded-2xl px-6 py-4 text-center">
                  <div className="font-heading font-bold text-2xl text-[#1FB5A8]">{s.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            <a
              href="https://instagram.com/akerke_kaniyeva"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E91E63] to-[#FF5E5B] text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              <InstagramIcon className="w-4 h-4" />
              {t('instagram')}
            </a>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
