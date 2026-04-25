'use client';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { reviews } from '@/data/reviews';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import FadeIn from './FadeIn';

export default function ReviewsCarousel() {
  const t = useTranslations('reviews');
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  return (
    <section className="py-16 sm:py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#14213D]">
                {t('sectionTitle')} 🤍
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => emblaApi?.scrollPrev()}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#1FB5A8] hover:text-white hover:border-[#1FB5A8] transition-all"
                aria-label="Предыдущий"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => emblaApi?.scrollNext()}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#1FB5A8] hover:text-white hover:border-[#1FB5A8] transition-all"
                aria-label="Следующий"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </FadeIn>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="flex-shrink-0 w-full md:w-[calc(50%-10px)] lg:w-[calc(33.33%-14px)] bg-white rounded-2xl p-5 shadow-sm"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0 bg-gray-100">
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-[#14213D]">{review.name}</div>
                    <div className="text-xs text-[#1FB5A8]">{review.tour}</div>
                  </div>
                  <div className="ml-auto text-yellow-400 text-sm">★★★★★</div>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {review.text}
                </p>

                {/* Photos */}
                {review.photos.length > 0 && (
                  <div className="flex gap-2">
                    {review.photos.slice(0, 2).map((photo, i) => (
                      <div key={i} className="relative h-20 flex-1 rounded-xl overflow-hidden">
                        <Image
                          src={photo}
                          alt=""
                          fill
                          sizes="150px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <FadeIn delay={0.2}>
          <div className="text-center mt-8">
            <a
              href="https://instagram.com/akerke_kaniyeva"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E91E63] font-semibold hover:underline"
            >
              {t('instaCta')}
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
