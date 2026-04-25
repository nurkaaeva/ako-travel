import { getTranslations } from 'next-intl/server';
import TourGrid from '@/components/TourGrid';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('toursTitle') };
}

export default function ToursPage() {
  return (
    <div className="pt-16">
      <TourGrid />
    </div>
  );
}
