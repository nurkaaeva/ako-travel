import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Calendar, Users, MapPin } from 'lucide-react';
import { Tour } from '@/data/tours';
import PriceTag from './PriceTag';
import IncludedList from './IncludedList';
import { formatDateRange } from '@/lib/utils';

interface TourCardProps {
  tour: Tour;
}

export default function TourCard({ tour }: TourCardProps) {
  const locale = useLocale() as 'ru' | 'kk' | 'en';
  const t = useTranslations('tours');

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.99] flex flex-col group">
      {/* Image */}
      <div className="relative h-52 sm:h-60 overflow-hidden">
        <Image
          src={tour.cover}
          alt={tour.title[locale]}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="bg-white/90 backdrop-blur-sm text-[#14213D] text-xs font-semibold px-2.5 py-1 rounded-full">
            {tour.flag} {tour.country}
          </span>
          {tour.region === 'kpop' && (
            <span className="bg-[#E91E63] text-white text-xs font-bold px-2.5 py-1 rounded-full">
              🎤 K-POP
            </span>
          )}
        </div>

        {tour.spotsLeft !== undefined && tour.spotsLeft <= 3 && (
          <div className="absolute top-3 right-3">
            <span className="bg-[#FF5E5B] text-white text-xs font-bold px-2.5 py-1 rounded-full animate-pulse">
              🔥 {tour.spotsLeft === 1 ? t('spotsOne') : `${t('spotsLeft', { count: tour.spotsLeft })}`}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        <h3 className="font-heading font-bold text-sm sm:text-base text-[#14213D] line-clamp-2 leading-snug">
          {tour.title[locale]}
        </h3>

        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {formatDateRange(tour.startDate, tour.endDate, locale)}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {t('groupSize', { size: tour.groupSize })}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {t('departure', { city: tour.departureCity })}
          </span>
        </div>

        <div className="flex-1">
          <IncludedList items={tour.included[locale]} max={3} />
        </div>

        <div className="flex items-end justify-between gap-3 mt-auto pt-2">
          <PriceTag
            priceKZT={tour.priceKZT}
            priceUSD={tour.priceUSD}
            oldPriceKZT={tour.oldPriceKZT}
            variant={tour.region === 'kpop' ? 'kpop' : 'coral'}
            size="sm"
          />
          <Link
            href={`/${locale}/tours/${tour.slug}`}
            className="bg-[#1FB5A8] text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-[#18a098] transition-colors min-h-[40px] flex items-center whitespace-nowrap"
          >
            {t('details')} →
          </Link>
        </div>
      </div>
    </div>
  );
}
