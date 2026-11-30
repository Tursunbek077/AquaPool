import { Navigate } from 'react-router'
import ProfileGate from '../components/customer/ProfileGate'
import { Section } from '../components/common'
import BannerAmbient from '../components/home/BannerAmbient'
import { useProfile } from '../hooks/useProfile'
import { createTiltHandlers } from '../utils/cardEffects'

// Faqat --mx/--my (kursor ortidan yorug'lik) kerak, banner egilmaydi.
const { onPointerMove, onPointerLeave } = createTiltHandlers(0)

// "Kirish" sahifasi: hozircha kabinetdagi ism va telefon formasi.
// Kirgan mijoz to'g'ridan-to'g'ri kabinetga o'tadi.
// 6-bosqichda shu yerga haqiqiy login va parol (AuthContext) keladi.
export default function SignInPage() {
  const { isSignedIn } = useProfile()

  if (isSignedIn) return <Navigate to="/kabinet/bronlar" replace />

  return (
    <Section tone="aqua" className="py-6 sm:py-16">
      {/* Jonli ocean banner (suv nurlari, pufakchalar, to'lqin) ichida kirish formasi */}
      <div
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="group/banner relative isolate overflow-hidden rounded-3xl bg-ocean-600 px-3 py-6 sm:px-10 sm:py-14"
      >
        <BannerAmbient tone="ocean" />
        <ProfileGate />
      </div>
    </Section>
  )
}
