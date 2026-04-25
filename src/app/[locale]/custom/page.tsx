import { getTranslations } from 'next-intl/server';
import CustomTourForm from '@/components/CustomTourForm';
import FadeIn from '@/components/FadeIn';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('customTitle') };
}

export default async function CustomPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'custom' });

  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#FAF7F2]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-10">
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-[#14213D] mb-3">
              {t('pageTitle')} ✈️
            </h1>
            <p className="text-gray-600">{t('pageSubtitle')}</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
            <CustomTourForm />
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
