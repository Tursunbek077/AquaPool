// Xizmat kartalarining hover mavzulari (ServicePreviewCard - Bosh sahifa, ServiceCard - Xizmatlar sahifasi).
// Alohida faylda: komponent fayllaridan faqat komponent eksport qilinsin (Fast Refresh uchun).

// Har bir xizmatning hover effekti o'z mavzusiga mos (preview.fx).
// Hamma kartaga umumiy: 3D egilish, aylanuvchi rangli chegara, sichqoncha bilan siljuvchi rasm (parallaks),
// yaltiroq nur, kursor ortidan yuruvchi yorug'lik.
//  wave    - Erkin suzish: to'lqinli suv, suv ostidagi yorug' dog'lar, yaltirash
//  bubbles - Bolalar akademiyasi: pufakchalar, tushuvchi konfetti, yulduzchalar, silkinuvchi yorliq
//  focus   - Individual darslar: kursor atrofida fokus, nishon chiziqlari, kamera ramkasi
//  pulse   - Ayollar akvaaerobikasi: ritmik urish, tarqaluvchi halqalar, ekvalayzer
// Hammasi `motion-safe:` bilan: "harakatni kamaytirish" yoqilganda faqat rang va zoom qoladi.
export const THEMES = {
  wave: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(8_126_139)_22%,rgb(103_232_249)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(8_126_139/0.35)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(8_126_139/0.16),transparent_70%)]',
    bar: 'bg-ocean-600',
    accent: 'group-hover:text-ocean-600',
  },
  bubbles: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_191_36)_22%,rgb(244_114_182)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(245_158_11/0.35)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_191_36/0.22),transparent_70%)]',
    bar: 'bg-warning-600',
    accent: 'group-hover:text-warning-600',
  },
  focus: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(7_31_48)_22%,rgb(148_163_184)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(7_31_48/0.4)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(7_31_48/0.1),transparent_70%)]',
    bar: 'bg-navy-900',
    accent: 'group-hover:text-navy-900',
  },
  pulse: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(224_85_154)_22%,rgb(167_139_250)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(224_85_154/0.35)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(236_72_153/0.16),transparent_70%)]',
    bar: 'bg-[#e0559a]',
    accent: 'group-hover:text-[#c2417f]',
  },
  //  sauna - VIP Lounge & Fin saunasi: iliq to'q sariq nur, bug', uchqunlar (GalleryFx qatlami)
  sauna: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_191_36)_22%,rgb(234_88_12)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(234_88_12/0.38)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_146_60/0.2),transparent_70%)]',
    bar: 'bg-amber-500',
    accent: 'group-hover:text-orange-600',
  },
  //  gym - Guruh mashg'ulotlari (kattalar): tezlik chiziqlari, ritmik ekvalayzer (GalleryFx qatlami)
  gym: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(248_113_113)_22%,rgb(249_115_22)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(239_68_68/0.35)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(248_113_113/0.18),transparent_70%)]',
    bar: 'bg-red-500',
    accent: 'group-hover:text-red-600',
  },
}

// Rasm: hoverda kattalashadi va kursorga qarama-qarshi siljiydi (parallaks); --rx/--ry -1..1
export const IMG_BASE =
  'transition-transform duration-500 ease-out [translate:calc(var(--rx,0)*-14px)_calc(var(--ry,0)*-10px)]'
export const IMG_ZOOM = {
  wave: 'group-hover:scale-[1.18]',
  bubbles: 'group-hover:scale-[1.18]',
  focus: 'group-hover:scale-[1.22]',
  pulse: 'group-hover:scale-[1.16] group-hover:motion-safe:animate-beat',
  sauna: 'group-hover:scale-[1.15]',
  gym: 'group-hover:scale-[1.15]',
}

// Xizmatlar sahifasidagi (ServiceCard) har bir xizmatning mavzusi
export const FX_BY_SERVICE = {
  'erkin-suzish': 'wave',
  'individual-murabbiy': 'focus',
  'guruh-kattalar': 'gym',
  akvaaerobika: 'pulse',
  'bolalar-sport-guruhi': 'bubbles',
  'vip-lounge-sauna': 'sauna',
}
