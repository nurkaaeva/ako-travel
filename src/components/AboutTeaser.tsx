import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import InstagramIcon from './InstagramIcon';
import FadeIn from './FadeIn';

export default function AboutTeaser() {
  const t = useTranslations('about');
  const locale = useLocale();

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <h2 className="font-heading font-bold text-xl text-[#1FB5A8] mb-10 sm:mb-12">
            {t('sectionTitle')}
          </h2>
        </FadeIn>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
          {/* Photo */}
          <FadeIn delay={0.1} className="w-full max-w-sm mx-auto lg:mx-0 flex-shrink-0">
            <div className="relative">
              <div className="w-full aspect-[3/4] relative rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1530577197743-7adf14294584?w=600&q=80"
                  alt="Акерке Каниева"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#1FB5A8] text-white rounded-2xl px-4 py-3 shadow-lg">
                <div className="font-heading font-bold text-2xl">30+</div>
                <div className="text-xs opacity-90">туров</div>
              </div>
            </div>
          </FadeIn>

          {/* Text */}
          <FadeIn delay={0.2} className="flex-1">
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#14213D] mb-6">
              {t('title')}
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed mb-6">
              <p>{t('p1')}</p>
              <p>{t('p2')}</p>
              <p>{t('p3')}</p>
            </div>

            <blockquote className="border-l-4 border-[#1FB5A8] pl-5 py-1 my-6">
              <p className="text-[#14213D] font-semibold text-lg leading-snug italic">
                «{t('quote')}»
              </p>
            </blockquote>

            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${locale}/about`}
                className="bg-[#1FB5A8] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#18a098] transition-colors min-h-[48px] flex items-center"
              >
                {t('cta')}
              </Link>
              <a
                href="https://instagram.com/akerke_kaniyeva"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-gray-200 text-gray-700 font-semibold px-5 py-3 rounded-full hover:border-[#E91E63] hover:text-[#E91E63] transition-colors min-h-[48px]"
              >
                <InstagramIcon className="w-4 h-4" />
                {t('instagram')}
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
