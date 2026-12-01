import { Link, useLocation } from 'react-router'
import { LogIn, ShieldCheck, UserPlus } from 'lucide-react'
import { Button, Card } from '../common'

// Kabinetga kirish: shaxsiy bronlar, abonementlar va cheklar faqat haqiqiy akkaunt bilan ochiladi.
export default function ProfileGate() {
  const location = useLocation()
  const next = encodeURIComponent(location.pathname || '/kabinet/bronlar')

  return (
    <div className="group/form relative mx-auto max-w-md">
      <Card padding="none" className="relative p-5 sm:p-8">
        <span className="relative inline-flex motion-safe:animate-float">
          <span aria-hidden="true" className="absolute inset-0 rounded-xl bg-ocean-600/30 motion-safe:animate-ripple" />
          <span className="relative flex size-11 items-center justify-center rounded-xl bg-aqua-200 text-ocean-600 sm:size-12">
            <ShieldCheck className="size-5 sm:size-6" aria-hidden="true" />
          </span>
        </span>
        <h2 className="mt-3 text-xl font-extrabold tracking-tight sm:mt-4 sm:text-2xl">Kabinetga kirish</h2>
        <p className="mb-5 mt-1.5 text-[13px] leading-snug text-navy-500 sm:text-sm sm:leading-normal">
          Bronlaringiz, abonementlaringiz va to&apos;lov cheklaringizni ko&apos;rish uchun shaxsiy akkauntingizga kiring
          yoki ro&apos;yxatdan o&apos;ting.
        </p>
        <div className="flex flex-col gap-3">
          <Button as={Link} to={`/kirish?next=${next}`} size="lg" fullWidth rightIcon={<LogIn className="size-4" />}>
            Akkauntga kirish
          </Button>
          <Button
            as={Link}
            to="/royxatdan-otish"
            variant="soft"
            size="lg"
            fullWidth
            rightIcon={<UserPlus className="size-4" />}
          >
            Ro&apos;yxatdan o&apos;tish
          </Button>
        </div>
      </Card>
    </div>
  )
}
