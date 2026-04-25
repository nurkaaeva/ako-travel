import { useTranslations } from 'next-intl';
import { Users, Heart, ShieldCheck, Utensils } from 'lucide-react';
import FadeIn from './FadeIn';

const icons = [
  <Users key="users" className="w-8 h-8" />,
  <Heart key="heart" className="w-8 h-8" />,
  <ShieldCheck key="shield" className="w-8 h-8" />,
  <Utensils key="food" className="w-8 h-8" />,
];

const colors = ['#1FB5A8', '#E91E63', '#FFB142', '#FF5E5B'];

export default function Features() {
  const t = useTranslations('features');

  const items = [
    { titleKey: 'f1Title', descKey: 'f1Desc' },
    { titleKey: 'f2Title', descKey: 'f2Desc' },
    { titleKey: 'f3Title', descKey: 'f3Desc' },
    { titleKey: 'f4Title', descKey: 'f4Desc' },
  ] as const;

  return (
    <section className="py-16 sm:py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#14213D] text-center mb-10">
            {t('title')} 🤍
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: colors[i] + '20', color: colors[i] }}
                >
                  {icons[i]}
                </div>
                <h3 className="font-heading font-bold text-sm text-[#14213D] mb-2">
                  {t(item.titleKey)}
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                  {t(item.descKey)}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
