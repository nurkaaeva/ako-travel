import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import FadeIn from './FadeIn';

export default function CustomTourTeaser() {
  const t = useTranslations('custom');
  const locale = useLocale();

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1400&q=80"
          alt="Custom tour"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#14213D]/70" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <FadeIn>
          <h2 className="font-heading font-bold text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            {t('sectionTitle')} 🗺️
          </h2>
          <p className="text-white/80 text-lg mb-8">
            {t('sectionDesc')}
          </p>
          <Link
            href={`/${locale}/custom`}
            className="inline-block bg-[#FF5E5B] text-white font-bold px-10 py-4 rounded-full hover:bg-[#e54a47] hover:shadow-lg hover:-translate-y-0.5 transition-all min-h-[52px]"
          >
            {t('sectionCta')} →
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
