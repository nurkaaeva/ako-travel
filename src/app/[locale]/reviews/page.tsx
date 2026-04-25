import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { reviews } from '@/data/reviews';
import FadeIn from '@/components/FadeIn';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('reviewsTitle') };
}

export default async function ReviewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'reviews' });

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-[#14213D] mb-2">{t('pageTitle')}</h1>
          <p className="text-gray-500 mb-10">{t('pageSubtitle')}</p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <FadeIn key={review.id} delay={i * 0.08}>
              <div className="bg-white rounded-2xl p-5 shadow-sm h-full flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-gray-100">
                    <Image src={review.avatar} alt={review.name} fill sizes="48px" className="object-cover" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#14213D]">{review.name}</div>
                    <div className="text-xs text-[#1FB5A8]">{review.tour}</div>
                  </div>
                  <div className="ml-auto text-yellow-400">★★★★★</div>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-4">{review.text}</p>

                {review.photos.length > 0 && (
                  <div className="flex gap-2">
                    {review.photos.map((photo, pi) => (
                      <div key={pi} className="relative h-24 flex-1 rounded-xl overflow-hidden">
                        <Image src={photo} alt="" fill sizes="150px" className="object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="text-center mt-12">
            <a
              href="https://instagram.com/akerke_kaniyeva"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E91E63] font-semibold hover:underline text-lg"
            >
              {t('instaCta')}
            </a>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
