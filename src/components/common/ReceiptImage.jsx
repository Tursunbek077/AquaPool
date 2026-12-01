import { useEffect, useState } from 'react'
import { resolveReceiptUrl } from '../../services/receiptService'
import Spinner from './Spinner'

// Maxfiy Supabase bucket ("receipts") dan chek rasmini vaqtinchalik signed URL bilan yuklaydi.
export default function ReceiptImage({ src, alt, className }) {
  const isStorageRef = typeof src === 'string' && src.startsWith('storage:')
  const [signedState, setSignedState] = useState({ src: '', url: null, failed: false })

  useEffect(() => {
    if (!isStorageRef) return undefined
    let cancelled = false
    resolveReceiptUrl(src)
      .then((url) => {
        if (!cancelled) setSignedState({ src, url, failed: !url })
      })
      .catch(() => {
        if (!cancelled) setSignedState({ src, url: null, failed: true })
      })
    return () => {
      cancelled = true
    }
  }, [isStorageRef, src])

  if (!src) return null

  if (!isStorageRef) {
    return <img src={src} alt={alt} className={className} />
  }

  const ready = signedState.src === src
  if (!ready) {
    return (
      <div className="flex h-48 items-center justify-center rounded-xl border border-aqua-300 bg-aqua-50">
        <Spinner />
      </div>
    )
  }

  if (signedState.failed || !signedState.url) {
    return (
      <p className="rounded-xl border border-danger-200 bg-danger-50 p-4 text-center text-xs font-semibold text-danger-700">
        Chek rasmini yuklab bo&apos;lmadi yoki ruxsat yo&apos;q.
      </p>
    )
  }

  return <img src={signedState.url} alt={alt} className={className} />
}
