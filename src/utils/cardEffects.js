// Kartalar uchun umumiy hover effekti: sichqoncha ortidan yuruvchi yorug'lik (--mx, --my),
// -1..1 oralig'idagi siljish (--rx, --ry, parallaks uchun) va 3D egilish.
// Faqat sichqoncha uchun: sensorli ekranda egilish ishlamaydi. "Harakatni kamaytirish" yoqilgan bo'lsa egilish o'chadi.
//
// Sensorli ekranda (hover yo'q) sichqoncha o'rniga: karta ekran markaziga kelganda unga `data-active` qo'yiladi
// va u `hover:` / `group-hover:` effektlarini yoqadi (index.css dagi `@custom-variant hover`). Karta markazdan
// chiqqach effekt o'chadi, shuning uchun bir vaqtda faqat markazdagi karta "jonlanadi".

// Ikkita kuzatuvchi: oddiy (balandlikning 10% li tor "chiziq") va ingichka (aynan markaz chizig'i).
// Ingichka rejim past elementlar (to'lov qatorlari kabi) uchun: bir vaqtda faqat bittasi jonlanadi.
const observers = {}

function getActiveObserver(line) {
  const key = line ? 'line' : 'band'
  if (observers[key] || typeof IntersectionObserver === 'undefined') return observers[key]
  observers[key] = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => entry.target.toggleAttribute('data-active', entry.isIntersecting))
    },
    // Tik: oddiy -45% (balandlikning 10%) yoki ingichka -50% (chiziq); yon -30% (karuselda faqat markazdagi karta)
    { rootMargin: line ? '-50% -30% -50% -30%' : '-45% -30% -45% -30%', threshold: 0 },
  )
  return observers[key]
}

// `ref` callback: faqat hover yo'q qurilmalarda ishlaydi. React 19: qaytgan funksiya tozalash uchun.
function makeWatchActive(line) {
  return function watchActive(node) {
    if (!node || typeof window === 'undefined' || !window.matchMedia('(hover: none)').matches) return undefined
    const observer = getActiveObserver(line)
    observer?.observe(node)
    return () => {
      observer?.unobserve(node)
      node.removeAttribute('data-active')
    }
  }
}

// options.line: true bo'lsa, past elementlar uchun ingichka markaz chizig'i ishlatiladi
export function createTiltHandlers(maxDeg = 9, { line = false } = {}) {
  const watchActive = makeWatchActive(line)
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

  return { onPointerMove, onPointerLeave, ref: watchActive }
}
