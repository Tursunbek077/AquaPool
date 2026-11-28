import { useEffect, useRef, useState } from 'react'

// Element ekranga kirganda bir marta `true` qaytaradi (sahifa pastiga aylantirilganda animatsiya boshlash uchun).
// IntersectionObserver bo'lmasa darrov `true`: kontent hech qachon yashirin qolmaydi.
export function useInView({ threshold = 0.15 } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
}
