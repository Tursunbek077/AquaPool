import { QRCodeSVG } from 'qrcode.react'
import { cn } from '../../utils/cn'

/**
 * Resepsiyada skanerlash uchun bron QR kodi (bron raqami va 6 xonali tasdiq kodi).
 */
export default function BookingQrCode({ bookingNumber, code, size = 84, className }) {
  const value = `AQUAPOOL:${bookingNumber}:${code}`
  return (
    <div
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-xl border border-aqua-300 bg-white p-2 shadow-xs',
        className,
      )}
    >
      <QRCodeSVG
        value={value}
        size={size}
        level="M"
        bgColor="#ffffff"
        fgColor="#071f30"
        title={`Bron #${bookingNumber} QR kodi (${code})`}
      />
    </div>
  )
}
