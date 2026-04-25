import { getTranslations } from 'next-intl/server';
import TourCalendar from '@/components/TourCalendar';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('calendarTitle') };
}

export default function CalendarPage() {
  return (
    <div className="pt-24 pb-16">
      <TourCalendar />
    </div>
  );
}
