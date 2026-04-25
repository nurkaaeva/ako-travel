'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

const heroImages = [
  'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&q=80',
  'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=1600&q=80',
  'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=1600&q=80',
];

export default function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImages[0]}
          alt="Hero background"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14213D]/80 via-[#14213D]/50 to-transparent lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-24 lg:py-32 w-full">
        <div className="max-w-xl lg:max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* K-pop badge */}
            <Link
              href={`/${locale}/kpop`}
              className="inline-flex items-center gap-1.5 bg-[#E91E63] text-white text-xs font-bold px-3 py-1.5 rounded-full mb-5 hover:bg-[#c2185b] transition-colors"
            >
              {t('kpopBadge')}
            </Link>

            <h1 className="font-heading font-bold text-white leading-tight mb-2"
              style={{ fontSize: 'clamp(2.4rem, 6vw, 5.5rem)' }}>
              {t('title')}
            </h1>
            <div className="text-[#1FB5A8] font-heading font-semibold mb-4"
              style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)' }}>
              ✈️ {t('subtitle')}
            </div>

            <p className="text-white/90 text-base sm:text-lg mb-4 max-w-md">
              {t('description')}
            </p>

            <p className="text-white/60 text-sm italic mb-8 max-w-md leading-relaxed">
              {t('quote')}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link
                href={`/${locale}/tours`}
                className="bg-[#1FB5A8] text-white font-bold px-8 py-4 rounded-full text-center hover:bg-[#18a098] hover:shadow-lg hover:-translate-y-0.5 transition-all min-h-[52px] flex items-center justify-center"
              >
                {t('ctaTours')} →
              </Link>
              <Link
                href={`/${locale}/custom`}
                className="border-2 border-white text-white font-bold px-8 py-4 rounded-full text-center hover:bg-white hover:text-[#14213D] transition-all min-h-[52px] flex items-center justify-center"
              >
                {t('ctaCustom')}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
