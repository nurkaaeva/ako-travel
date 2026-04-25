'use client';
import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

interface FormData {
  name: string;
  phone: string;
  destinations: string[];
  dates: string;
  people: string;
  budget: number;
  interests: string[];
  dream: string;
}

export default function CustomTourForm() {
  const t = useTranslations('custom');
  const locale = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: '', phone: '', destinations: [], dates: '', people: '2', budget: 1500, interests: [], dream: '',
  });

  const destinations = [
    { key: 'destAsia', value: 'asia' },
    { key: 'destEurope', value: 'europe' },
    { key: 'destCaucasus', value: 'caucasus' },
    { key: 'destSurprise', value: 'surprise' },
  ] as const;

  const interests = [
    { key: 'intFood', value: 'food' },
    { key: 'intNature', value: 'nature' },
    { key: 'intActive', value: 'active' },
    { key: 'intCulture', value: 'culture' },
    { key: 'intSoul', value: 'soul' },
    { key: 'intPhoto', value: 'photo' },
  ] as const;

  function toggleArray(arr: string[], value: string): string[] {
    return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch('/api/custom-tour', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-20 px-4">
        <div className="text-6xl mb-6">💌</div>
        <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#14213D] mb-4">{t('successTitle')}</h2>
        <p className="text-gray-600 text-lg mb-8">{t('successText')}</p>
        <Link
          href={`/${locale}`}
          className="inline-block bg-[#1FB5A8] text-white font-bold px-8 py-4 rounded-full hover:bg-[#18a098] transition-colors"
        >
          {t('successCta')}
        </Link>
      </div>
    );
  }

  const inputClass = "w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1FB5A8] focus:ring-1 focus:ring-[#1FB5A8] min-h-[48px] transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-[#14213D] mb-1.5">{t('formName')} *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
            placeholder="Алия"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#14213D] mb-1.5">{t('formPhone')} *</label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputClass}
            placeholder="+7 777 123 45 67"
          />
        </div>
      </div>

      {/* Destination chips */}
      <div>
        <label className="block text-sm font-semibold text-[#14213D] mb-2">{t('formDestination')}</label>
        <div className="flex flex-wrap gap-2">
          {destinations.map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() => setForm({ ...form, destinations: toggleArray(form.destinations, d.value) })}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all min-h-[40px] ${
                form.destinations.includes(d.value)
                  ? 'bg-[#1FB5A8] text-white'
                  : 'bg-[#FAF7F2] text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t(d.key)}
            </button>
          ))}
        </div>
      </div>

      {/* Dates + People */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-[#14213D] mb-1.5">{t('formDates')}</label>
          <input
            type="text"
            value={form.dates}
            onChange={(e) => setForm({ ...form, dates: e.target.value })}
            className={inputClass}
            placeholder="Июль 2026"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#14213D] mb-1.5">{t('formPeople')}</label>
          <select
            value={form.people}
            onChange={(e) => setForm({ ...form, people: e.target.value })}
            className={inputClass}
          >
            {['1', '2', '3', '4', '5', '6+'].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Budget slider */}
      <div>
        <label className="block text-sm font-semibold text-[#14213D] mb-1.5">
          {t('formBudget')}: <span className="text-[#1FB5A8]">${form.budget.toLocaleString()}</span>
        </label>
        <input
          type="range"
          min={500}
          max={5000}
          step={100}
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: Number(e.target.value) })}
          className="w-full accent-[#1FB5A8] min-h-[44px]"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>$500</span><span>$5 000+</span>
        </div>
      </div>

      {/* Interests */}
      <div>
        <label className="block text-sm font-semibold text-[#14213D] mb-2">{t('formInterests')}</label>
        <div className="flex flex-wrap gap-2">
          {interests.map((int) => (
            <button
              key={int.value}
              type="button"
              onClick={() => setForm({ ...form, interests: toggleArray(form.interests, int.value) })}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all min-h-[40px] ${
                form.interests.includes(int.value)
                  ? 'bg-[#FF5E5B] text-white'
                  : 'bg-[#FAF7F2] text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t(int.key)}
            </button>
          ))}
        </div>
      </div>

      {/* Dream textarea */}
      <div>
        <label className="block text-sm font-semibold text-[#14213D] mb-1.5">{t('formDream')}</label>
        <textarea
          rows={4}
          value={form.dream}
          onChange={(e) => setForm({ ...form, dream: e.target.value })}
          className={`${inputClass} min-h-[120px] resize-none`}
          placeholder={t('formDreamPlaceholder')}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#1FB5A8] text-white font-bold py-4 rounded-full hover:bg-[#18a098] transition-colors min-h-[56px] text-base disabled:opacity-70"
      >
        {loading ? '...' : t('formSubmit')} ✈️
      </button>
    </form>
  );
}
