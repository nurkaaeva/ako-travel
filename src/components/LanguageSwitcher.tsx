'use client';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { useTransition } from 'react';

const locales = [
  { code: 'ru', label: 'RU' },
  { code: 'kk', label: 'KZ' },
  { code: 'en', label: 'EN' },
];

export default function LanguageSwitcher({ onSelect }: { onSelect?: () => void }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();

  function switchLocale(newLocale: string) {
    if (newLocale === locale) return;
    const segments = pathname.split('/');
    segments[1] = newLocale;
    startTransition(() => {
      router.replace(segments.join('/'));
    });
    onSelect?.();
  }

  return (
    <div className="flex items-center gap-1">
      {locales.map((l, i) => (
        <span key={l.code} className="flex items-center">
          {i > 0 && <span className="text-gray-300 mx-0.5 text-xs select-none">|</span>}
          <button
            onClick={() => switchLocale(l.code)}
            className={`text-xs font-semibold px-1 py-0.5 rounded transition-colors min-h-[28px] min-w-[28px] ${
              locale === l.code
                ? 'text-[#1FB5A8]'
                : 'text-gray-500 hover:text-[#1FB5A8]'
            }`}
          >
            {l.label}
          </button>
        </span>
      ))}
    </div>
  );
}
