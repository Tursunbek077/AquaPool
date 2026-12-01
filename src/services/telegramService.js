// Yangi bron yaratilganda admin Telegram guruhiga bildirishnoma yuborish.
// Edge Function bazadan bookingId + code bo'yicha o'zi tekshirib yuboradi.

import { isSupabaseConfigured, supabase } from './supabaseClient'

export async function notifyAdminNewBooking(booking) {
  if (!isSupabaseConfigured || !supabase || !booking?.id || !booking?.code) {
    return { ok: false, skipped: true }
  }
  try {
    const { data, error } = await supabase.functions.invoke('telegram-notify', {
      body: { bookingId: booking.id, code: booking.code },
    })
    if (error) return { ok: false, error: error.message }
    return { ok: true, data }
  } catch (err) {
    return { ok: false, error: err?.message || 'Telegram xabari yuborilmadi' }
  }
}
