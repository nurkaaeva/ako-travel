import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { MessageCircle } from 'lucide-react';
import InstagramIcon from './InstagramIcon';

export default function Footer() {
  const t = useTranslations('footer');
  const tn = useTranslations('nav');
  const locale = useLocale();

  return (
    <footer className="bg-[#14213D] text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="font-heading font-bold text-lg mb-1">АКЕРКЕ КАНИЕВА</div>
            <div className="text-[#1FB5A8] text-sm mb-3">{t('tagline')}</div>
            <div className="text-gray-400 text-sm">{t('departure')}</div>
            <div className="flex items-center gap-4 mt-5">
              <a href="https://instagram.com/akerke_kaniyeva" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-400 hover:text-[#1FB5A8] transition-colors">
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a href="https://wa.me/77001234567" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-gray-400 hover:text-[#25D366] transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <div className="font-heading font-semibold text-sm mb-4 text-gray-300 uppercase tracking-wider">Навигация</div>
            <ul className="space-y-2">
              {[
                { href: `/${locale}/tours`, label: tn('tours') },
                { href: `/${locale}/kpop`, label: tn('kpop') },
                { href: `/${locale}/calendar`, label: tn('calendar') },
                { href: `/${locale}/about`, label: tn('about') },
                { href: `/${locale}/reviews`, label: tn('reviews') },
                { href: `/${locale}/contact`, label: tn('contact') },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="font-heading font-semibold text-sm mb-4 text-gray-300 uppercase tracking-wider">Контакты</div>
            <div className="space-y-2 text-sm text-gray-400">
              <div>📍 Алматы, Казахстан</div>
              <div>
                <a href="https://instagram.com/akerke_kaniyeva" target="_blank" rel="noopener noreferrer" className="hover:text-[#1FB5A8] transition-colors">
                  Instagram: @akerke_kaniyeva
                </a>
              </div>
              <div>
                <a href="https://wa.me/77001234567" target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] transition-colors">
                  WhatsApp: +7 700 123 45 67 {/* TODO: реальный номер */}
                </a>
              </div>
              <div>
                <a href="mailto:hello@akotravel.kz" className="hover:text-[#1FB5A8] transition-colors">
                  hello@akotravel.kz {/* TODO: реальный email */}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          {t('copy')}
        </div>
      </div>
    </footer>
  );
}
