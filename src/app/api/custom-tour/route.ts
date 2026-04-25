import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const TO_EMAIL = 'nurkaevvva@gmail.com';

export async function POST(request: NextRequest) {
  const data = await request.json();

  const destMap: Record<string, string> = {
    asia: 'Азия', europe: 'Европа', caucasus: 'Кавказ', surprise: 'Удиви меня',
  };
  const intMap: Record<string, string> = {
    food: 'Гастрономия', nature: 'Природа', active: 'Активный отдых',
    culture: 'Культура', soul: 'Soul-вайб', photo: 'Фото-локации',
  };

  const destinations = (data.destinations || []).map((d: string) => destMap[d] || d).join(', ') || '—';
  const interests = (data.interests || []).map((i: string) => intMap[i] || i).join(', ') || '—';

  if (!process.env.RESEND_API_KEY) {
    console.log('[Custom Tour — no RESEND_API_KEY, logging only]', data);
    return NextResponse.json({ success: true });
  }

  const { error } = await resend.emails.send({
    from: 'AKO Travel <onboarding@resend.dev>',
    to: TO_EMAIL,
    subject: `✈️ Новая заявка на тур от ${data.name || 'гостя'}`,
    html: `
      <div style="font-family:Inter,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#14213D">
        <h2 style="color:#1FB5A8;margin-bottom:4px">Новая заявка на тур</h2>
        <p style="color:#888;font-size:13px;margin-top:0">с сайта ako-travel</p>
        <table style="width:100%;border-collapse:collapse;margin-top:16px">
          <tr><td style="padding:8px 0;border-bottom:1px solid #f0f0f0;font-weight:600;width:140px">Имя</td><td style="padding:8px 0;border-bottom:1px solid #f0f0f0">${data.name || '—'}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #f0f0f0;font-weight:600">Телефон</td><td style="padding:8px 0;border-bottom:1px solid #f0f0f0">${data.phone || '—'}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #f0f0f0;font-weight:600">Направление</td><td style="padding:8px 0;border-bottom:1px solid #f0f0f0">${destinations}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #f0f0f0;font-weight:600">Даты</td><td style="padding:8px 0;border-bottom:1px solid #f0f0f0">${data.dates || '—'}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #f0f0f0;font-weight:600">Людей</td><td style="padding:8px 0;border-bottom:1px solid #f0f0f0">${data.people || '—'}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #f0f0f0;font-weight:600">Бюджет</td><td style="padding:8px 0;border-bottom:1px solid #f0f0f0">$${data.budget || '—'}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #f0f0f0;font-weight:600">Интересы</td><td style="padding:8px 0;border-bottom:1px solid #f0f0f0">${interests}</td></tr>
        </table>
        ${data.dream ? `<div style="margin-top:16px;background:#FAF7F2;border-radius:12px;padding:16px"><strong>Мечта:</strong><br/>${data.dream}</div>` : ''}
        <p style="margin-top:24px;font-size:12px;color:#aaa">Заявка отправлена через сайт ako-travel</p>
      </div>
    `,
  });

  if (error) {
    console.error('[Resend error]', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
