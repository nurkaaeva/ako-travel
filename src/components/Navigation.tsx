'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X, MessageCircle } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

const WHATSAPP_URL = 'https://wa.me/77001234567'; // TODO: реальный номер

export default function Navigation() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const links = [
    { href: `/${locale}/tours`, label: t('tours') },
    { href: `/${locale}/kpop`, label: t('kpop') },
    { href: `/${locale}/calendar`, label: t('calendar') },
    { href: `/${locale}/about`, label: t('about') },
    { href: `/${locale}/reviews`, label: t('reviews') },
    { href: `/${locale}/contact`, label: t('contact') },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
            href={`/${locale}`}
            className="font-heading font-bold text-base text-[#14213D] leading-tight hover:text-[#1FB5A8] transition-colors"
          >
            <span className="block text-[11px] text-[#1FB5A8] font-semibold tracking-widest uppercase">Akerke Kaniyeva</span>
            АВТОРСКИЕ ТУРЫ
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-gray-700 hover:text-[#1FB5A8] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher />
            <Link
              href={`/${locale}/custom`}
              className="bg-[#1FB5A8] text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-[#18a098] hover:shadow-md transition-all"
            >
              {t('bookNow')}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden p-2 text-[#14213D] min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Открыть меню"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile overlay menu */}
      {open && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">
          <div className="flex items-center justify-between px-4 h-16 border-b border-gray-100">
            <Link
              href={`/${locale}`}
              onClick={() => setOpen(false)}
              className="font-heading font-bold text-sm text-[#14213D]"
            >
              АВТОРСКИЕ ТУРЫ
            </Link>
            <button
              onClick={() => setOpen(false)}
              className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Закрыть меню"
            >
              <X className="w-6 h-6 text-[#14213D]" />
            </button>
          </div>

          <nav className="flex-1 flex flex-col justify-center px-8 gap-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-2xl font-heading font-semibold text-[#14213D] py-3 border-b border-gray-100 hover:text-[#1FB5A8] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="px-8 pb-10 flex flex-col gap-4">
            <LanguageSwitcher onSelect={() => setOpen(false)} />
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-4 rounded-full min-h-[52px]"
            >
              <MessageCircle className="w-5 h-5" />
              {t('whatsapp')}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
