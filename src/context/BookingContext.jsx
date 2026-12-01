import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import {
  cancelBooking,
  createBooking,
  loadBookings,
  rescheduleBooking,
  setBookingPaid,
  setBookingStatus,
  syncBookingsFromSupabase,
} from '../services/bookingService'
import { syncSlotOccupancyFromSupabase } from '../services/scheduleService'
import { isSupabaseConfigured } from '../services/supabaseClient'
import { BookingContext } from './bookingContext'

// Bronlar holati: barcha sahifalar (Jadval, kabinet, admin) shu yerdan oladi.
// Boshqa brauzer oynasida bron qilinsa, 'storage' hodisasi orqali yangilanadi.
export function BookingProvider({ children }) {
  const { user } = useAuth()
  const [bookings, setBookings] = useState(loadBookings)
  const [occupancy, setOccupancy] = useState({})

  const refresh = useCallback(() => {
    setBookings(loadBookings())
    if (isSupabaseConfigured) {
      syncSlotOccupancyFromSupabase()
        .then((map) => {
          if (map) setOccupancy(map)
        })
        .catch(() => {})
    }
  }, [])

  useEffect(() => {
    if (isSupabaseConfigured) {
      syncBookingsFromSupabase().then(setBookings).catch(() => {})
      syncSlotOccupancyFromSupabase()
        .then((map) => {
          if (map) setOccupancy(map)
        })
        .catch(() => {})
    }
    const onStorage = (event) => {
      if (event.key === null || event.key.startsWith('aquapool_booking')) refresh()
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [refresh, user?.id])

  const value = useMemo(
    () => ({
      bookings,
      occupancy,
      refresh,
      // Har bir amaldan keyin (muvaffaqiyatli yoki xato) ro'yxat qayta o'qiladi
      async create(input) {
        try {
          return await createBooking(input)
        } finally {
          refresh()
        }
      },
      async cancel(id) {
        try {
          await cancelBooking(id)
        } finally {
          refresh()
        }
      },
      async setStatus(id, status) {
        try {
          await setBookingStatus(id, status)
        } finally {
          refresh()
        }
      },
      async setPaid(id, paid) {
        try {
          await setBookingPaid(id, paid)
        } finally {
          refresh()
        }
      },
      async reschedule(id, nextSlotId) {
        try {
          return await rescheduleBooking(id, nextSlotId)
        } finally {
          refresh()
        }
      },
    }),
    [bookings, occupancy, refresh],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}
