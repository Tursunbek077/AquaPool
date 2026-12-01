import { Link } from 'react-router'
import { ArrowRight, Baby, CircleCheck, Trophy, Waves } from 'lucide-react'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { Badge, Button, Card } from '../common'
import { LevelCardFx, LevelRing } from './LevelFx'
import { FX_BY_LEVEL, LEVEL_THEMES } from './levelFxThemes'

const tilt = createTiltHandlers(7)

const LEVEL_ICONS = { 'aqua-start': Baby, 'aqua-pro': Waves, 'aqua-champion': Trophy }

// Akademiya daraja kartasi (Xizmatlar sahifasi). Hover/tegish effekti darajaga mos: pufakchalar, tezlik, oltin konfetti.
// Hamma kartaga umumiy: 3D egilish, aylanuvchi chegara, kursor ortidan yorug'lik, ikonka to'lishi, belgilar sakrashi,
// vaqt shkalasi to'lishi va tugmada yaltirash. Telefonda karta ekran markaziga kelganda ishlaydi (`data-active`).
export default function LevelCard({ level }) {
  const fx = FX_BY_LEVEL[level.id] ?? 'start'
  const theme = LEVEL_THEMES[fx]
  const Icon = LEVEL_ICONS[level.id] ?? Waves

  return (
    <div
      {...tilt}
      className="group relative h-full rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-2"
    >
      <LevelRing fx={fx} />
      <Card
        tone={level.featured ? 'featured' : 'light'}
        className={cn(
          'relative flex h-full flex-col overflow-hidden transition-shadow duration-300 group-hover:border-transparent',
          theme.shadow,
        )}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <LevelCardFx fx={fx} />
        </div>
        {/* Kursor ortidan yuruvchi yorug'lik */}
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100',
            theme.spot,
          )}
        />

        <div className="relative flex items-start justify-between">
          <span
            className={cn(
              'flex size-11 items-center justify-center rounded-xl bg-aqua-200 text-ocean-600 transition-[background-color,color,box-shadow,scale] duration-300 group-hover:scale-110',
              theme.icon,
            )}
          >
            <Icon className={cn('size-6', theme.iconAnim)} aria-hidden="true" />
          </span>
          <Badge variant={level.featured ? 'ocean' : 'neutral'} size="sm">
            {level.level}
          </Badge>
        </div>
        <p className="relative mt-4 text-xs font-bold uppercase tracking-wide text-ocean-600">
          {level.step} ({level.ages})
        </p>
        <h3 className="relative mt-1 text-xl font-extrabold sm:text-2xl">
          {level.title}
          <span
            aria-hidden="true"
            className={cn(
              'absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full transition-[width] duration-500 ease-out group-hover:w-20',
              theme.bar,
            )}
          />
        </h3>
        <p className="relative mt-1.5 text-[13px] leading-snug text-navy-500 sm:mt-2 sm:text-sm sm:leading-relaxed">
          {level.description}
        </p>
        <ul className="relative mt-3 flex flex-col gap-1.5 text-[13px] sm:mt-4 sm:gap-2 sm:text-sm">
          {level.points.map((point, index) => (
            <li
              key={point}
              style={{ transitionDelay: `${index * 50}ms` }}
              className="flex items-start gap-2 transition-transform duration-300 group-hover:translate-x-1.5"
            >
              <CircleCheck
                style={{ animationDelay: `${index * 90}ms` }}
                className={cn(
                  'mt-0.5 size-4 shrink-0 text-ocean-600 transition-colors duration-300 group-hover:motion-safe:animate-hop',
                  theme.check,
                )}
                aria-hidden="true"
              />
              {point}
            </li>
          ))}
        </ul>
        {/* Mashg'ulot vaqti: hoverda shkala to'ladi */}
        <div className="relative mt-4 flex items-center justify-between overflow-hidden rounded-lg bg-aqua-100 px-3 py-2 text-[13px] sm:mt-5 sm:py-2.5 sm:text-sm">
          <span
            aria-hidden="true"
            className={cn(
              'absolute inset-y-0 left-0 w-0 transition-[width] duration-1000 ease-out group-hover:w-full',
              theme.fill,
            )}
          />
          <span className="relative text-navy-500">Mashg'ulot vaqti:</span>
          <span className="relative font-bold">{level.duration} daqiqa</span>
        </div>
        <Button
          as={Link}
          to={level.bookTo ?? '/jadval?xizmat=bolalar-sport-guruhi#slotlar'}
          fullWidth
          className="relative mt-4 overflow-hidden group-hover:shadow-md"
          rightIcon={
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          }
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 group-hover:motion-safe:animate-sweep"
          />
          <span className="relative">Ro'yxatdan o'tish</span>
        </Button>
      </Card>
    </div>
  )
}
