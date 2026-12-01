// Xavfsiz Edge Function: klientdan kelgan matnga ishonmaydi, bazadan bookingId + code bo'yicha tekshiradi
// va har bir bron uchun faqat 1 marta Telegram xabar yuboradi (spam himoyasi).
// Secrets: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, (ixtiyoriy) ALLOWED_ORIGIN

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const PAYMENT_LABELS: Record<string, string> = {
  onsite: "Joyida to'lash",
  receipt: 'Karta cheki',
}

const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr']

function corsHeaders(req: Request) {
  const allowed = Deno.env.get('ALLOWED_ORIGIN')?.trim()
  const origin = req.headers.get('origin') ?? ''
  const allowOrigin = allowed ? (origin === allowed ? allowed : allowed) : '*'
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  }
}

function escapeHtml(text: unknown) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function formatUzDate(iso: string) {
  const parts = String(iso ?? '').split('-').map(Number)
  if (parts.length !== 3 || parts.some(Number.isNaN)) return escapeHtml(iso)
  const [, m, d] = parts
  return `${d}-${MONTHS[m - 1] ?? m}`
}

Deno.serve(async (req) => {
  const headers = corsHeaders(req)
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers })
  }

  try {
    const token = Deno.env.get('TELEGRAM_BOT_TOKEN')
    const chatId = Deno.env.get('TELEGRAM_CHAT_ID')
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    if (!token || !chatId || !supabaseUrl || !serviceKey) {
      return new Response(JSON.stringify({ error: 'Server secrets missing' }), {
        status: 500,
        headers: { ...headers, 'Content-Type': 'application/json' },
      })
    }

    const payload = await req.json()
    const bookingId = Number(payload?.bookingId ?? payload?.booking?.id)
    const code = String(payload?.code ?? payload?.booking?.code ?? '').trim()
    if (!Number.isFinite(bookingId) || bookingId <= 0 || !/^\d{6}$/.test(code)) {
      return new Response(JSON.stringify({ error: 'Valid bookingId and 6-digit code required' }), {
        status: 400,
        headers: { ...headers, 'Content-Type': 'application/json' },
      })
    }

    const adminClient = createClient(supabaseUrl, serviceKey)

    // Atomik qulf: faqat telegram_notified = false bo'lgan bron uchun 1 marta xabar ketadi
    const { data: booking, error } = await adminClient
      .from('bookings')
      .update({ telegram_notified: true })
      .eq('id', bookingId)
      .eq('code', code)
      .eq('telegram_notified', false)
      .select('id, number, name, phone, title, date, start_time, end_time, people, payment, code, comment, status')
      .maybeSingle()

    if (error || !booking) {
      return new Response(JSON.stringify({ ok: false, error: 'Booking not found or already notified' }), {
        status: 404,
        headers: { ...headers, 'Content-Type': 'application/json' },
      })
    }

    const text = [
      `🔔 <b>YANGI BRON #${booking.number}</b>`,
      `👤 Mijoz: ${escapeHtml(booking.name)} (${escapeHtml(booking.phone)})`,
      `🏊 Xizmat: ${escapeHtml(booking.title)}`,
      `📅 Vaqt: ${formatUzDate(booking.date)}, ${escapeHtml(booking.start_time)} — ${escapeHtml(booking.end_time)}`,
      `👥 Kishilar soni: ${booking.people} kishi`,
      `💳 To'lov usuli: ${PAYMENT_LABELS[booking.payment] ?? escapeHtml(booking.payment)}`,
      `🔑 Tasdiq kodi: <code>${escapeHtml(booking.code)}</code>`,
      booking.comment ? `💬 Izoh: ${escapeHtml(booking.comment)}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        reply_markup: {
          inline_keyboard: [
            [
              { text: '✅ Tasdiqlash', callback_data: `booking:confirmed:${booking.id}` },
              { text: '❌ Rad etish', callback_data: `booking:rejected:${booking.id}` },
            ],
          ],
        },
      }),
    })

    const tgJson = await tgRes.json()
    if (!tgJson.ok) {
      // Yuborish muvaffaqiyatsiz bo'lsa qayta urinish uchun bayroqni tiklaymiz
      await adminClient.from('bookings').update({ telegram_notified: false }).eq('id', booking.id)
    }

    return new Response(JSON.stringify({ ok: tgJson.ok }), {
      status: tgJson.ok ? 200 : 502,
      headers: { ...headers, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { ...headers, 'Content-Type': 'application/json' },
    })
  }
})
