import { getTranslations } from 'next-intl/server';
import Hero from '@/components/Hero';
import TourCalendar from '@/components/TourCalendar';
import AboutTeaser from '@/components/AboutTeaser';
import TourGrid from '@/components/TourGrid';
import KpopBanner from '@/components/KpopBanner';
import Features from '@/components/Features';
import ReviewsCarousel from '@/components/ReviewsCarousel';
import CustomTourTeaser from '@/components/CustomTourTeaser';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    title: t('homeTitle'),
    description: t('homeDesc'),
    openGraph: {
      title: t('homeTitle'),
      description: t('homeDesc'),
      images: ['https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80'],
    },
  };
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <TourCalendar />
      <AboutTeaser />
      <TourGrid />
      <KpopBanner />
      <Features />
      <ReviewsCarousel />
      <CustomTourTeaser />
    </>
  );
}
