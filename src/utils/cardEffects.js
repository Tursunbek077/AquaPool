// Kartalar uchun umumiy hover effekti: sichqoncha ortidan yuruvchi yorug'lik (--mx, --my) va 3D egilish.
// Faqat sichqoncha uchun: sensorli ekranda ishlamaydi. "Harakatni kamaytirish" yoqilgan bo'lsa egilish o'chadi.

export function createTiltHandlers(maxDeg = 9) {
  function onPointerMove(event) {
    if (event.pointerType && event.pointerType !== 'mouse') return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    card.style.setProperty('--mx', `${x}px`)
    card.style.setProperty('--my', `${y}px`)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rotateY = (x / rect.width - 0.5) * maxDeg
    const rotateX = (y / rect.height - 0.5) * -maxDeg
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  function onPointerLeave(event) {
    event.currentTarget.style.transform = ''
  }

  return { onPointerMove, onPointerLeave }
}
