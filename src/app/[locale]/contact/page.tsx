import { getTranslations } from 'next-intl/server';
import { MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import InstagramIcon from '@/components/InstagramIcon';
import FadeIn from '@/components/FadeIn';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('contactTitle') };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });

  const contacts = [
    {
      icon: <InstagramIcon className="w-6 h-6" />,
      label: t('instagram'),
      value: '@akerke_kaniyeva',
      href: 'https://instagram.com/akerke_kaniyeva',
      color: '#E91E63',
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      label: t('whatsapp'),
      value: '+7 700 123 45 67',
      href: 'https://wa.me/77001234567',
      color: '#25D366',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      label: t('email'),
      value: 'hello@akotravel.kz',
      href: 'mailto:hello@akotravel.kz',
      color: '#1FB5A8',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: t('city'),
      value: 'Алматы, Казахстан',
      href: null,
      color: '#FFB142',
    },
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <FadeIn>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-[#14213D] mb-2">{t('title')}</h1>
          <p className="text-gray-500 mb-10">{t('subtitle')}</p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contacts.map((c, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              {c.href ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow text-left group"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: c.color + '20', color: c.color }}>
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-0.5">{c.label}</div>
                    <div className="font-semibold text-[#14213D] group-hover:text-[#1FB5A8] transition-colors">{c.value}</div>
                  </div>
                </a>
              ) : (
                <div className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-sm text-left">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: c.color + '20', color: c.color }}>
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-0.5">{c.label}</div>
                    <div className="font-semibold text-[#14213D]">{c.value}</div>
                  </div>
                </div>
              )}
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
