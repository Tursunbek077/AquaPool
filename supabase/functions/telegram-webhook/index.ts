// Xavfsiz Telegram Webhook: X-Telegram-Bot-Api-Secret-Token headerini tekshiradi,
// soxta so'rovlarni 401 bilan rad etadi.
// Secrets: TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return diff === 0
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 })
  }

  const token = Deno.env.get('TELEGRAM_BOT_TOKEN')
  const webhookSecret = Deno.env.get('TELEGRAM_WEBHOOK_SECRET')
  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!token || !webhookSecret || !supabaseUrl || !serviceKey) {
    return new Response('Server secrets missing', { status: 500 })
  }

  const receivedSecret = req.headers.get('x-telegram-bot-api-secret-token') ?? ''
  if (!safeEqual(receivedSecret, webhookSecret)) {
    return new Response('Unauthorized', { status: 401 })
  }

  try {
    const update = await req.json()
    const callback = update?.callback_query
    if (!callback?.data) {
      return new Response(JSON.stringify({ ok: true, ignored: true }), {
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const [entity, nextStatus, idRaw] = String(callback.data).split(':')
    const id = Number(idRaw)
    if (entity !== 'booking' || !['confirmed', 'rejected'].includes(nextStatus) || !Number.isFinite(id)) {
      return new Response(JSON.stringify({ ok: true, ignored: true }), {
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const adminClient = createClient(supabaseUrl, serviceKey)
    const { error } = await adminClient.from('bookings').update({ status: nextStatus }).eq('id', id)

    const statusLabel = nextStatus === 'confirmed' ? '✅ Tasdiqlandi' : '❌ Rad etildi'
    const answerText = error ? `Xatolik: ${error.message}` : `Bron holati: ${statusLabel}`

    await fetch(`https://api.telegram.org/bot${token}/answerCallbackQuery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        callback_query_id: callback.id,
        text: answerText,
        show_alert: Boolean(error),
      }),
    })

    if (!error && callback.message) {
      const originalText = callback.message.text ?? ''
      const updatedText = `${originalText}\n\n<b>Holat: ${statusLabel}</b>`
      await fetch(`https://api.telegram.org/bot${token}/editMessageText`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: callback.message.chat.id,
          message_id: callback.message.message_id,
          text: updatedText,
          parse_mode: 'HTML',
        }),
      })
    }

    return new Response(JSON.stringify({ ok: !error }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
})
