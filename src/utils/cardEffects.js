// Kartalar uchun umumiy hover effekti: sichqoncha ortidan yuruvchi yorug'lik (--mx, --my),
// -1..1 oralig'idagi siljish (--rx, --ry, parallaks uchun) va 3D egilish.
// Faqat sichqoncha uchun: sensorli ekranda ishlamaydi. "Harakatni kamaytirish" yoqilgan bo'lsa egilish o'chadi.

export function createTiltHandlers(maxDeg = 9) {
  function onPointerMove(event) {
    if (event.pointerType && event.pointerType !== 'mouse') return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const nx = x / rect.width - 0.5
    const ny = y / rect.height - 0.5
    card.style.setProperty('--mx', `${x}px`)
    card.style.setProperty('--my', `${y}px`)
    card.style.setProperty('--rx', String(nx * 2))
    card.style.setProperty('--ry', String(ny * 2))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    card.style.transform = `perspective(900px) rotateX(${ny * -maxDeg}deg) rotateY(${nx * maxDeg}deg)`
  }

  function onPointerLeave(event) {
    const card = event.currentTarget
    card.style.transform = ''
    card.style.setProperty('--rx', '0')
    card.style.setProperty('--ry', '0')
  }

  return { onPointerMove, onPointerLeave }
}

// Magnitli tugma: kursor tugma ustida yurganda tugma kursor tomonga biroz tortiladi.
export function createMagnetHandlers(strength = 0.3) {
  function onPointerMove(event) {
    if (event.pointerType && event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = event.currentTarget
    const rect = node.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    node.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`
  }

  function onPointerLeave(event) {
    event.currentTarget.style.transform = ''
  }

  return { onPointerMove, onPointerLeave }
}
