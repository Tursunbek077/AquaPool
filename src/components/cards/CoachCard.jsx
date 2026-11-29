import { Link } from 'react-router'
import { ArrowRight, History } from 'lucide-react'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { Badge, Card, SmartImage } from '../common'
import { CoachPhotoFx, CoachRing } from './CoachFx'
import { COACH_THEMES } from './coachFxThemes'

const tilt = createTiltHandlers(8)

// Haftalik soat shkalasi: shu qiymat to'liq (100%) hisoblanadi
const MAX_WEEKLY_HOURS = 30

// Murabbiy kartasi. "Darsga yozilish" tanlangan murabbiy bilan Jadval sahifasini ochadi.
// fx: ixtiyoriy mavzuli hover/animatsiya effekti ("license" | "wellness" | "champion"). Bermasangiz oddiy karta.
export default function CoachCard({ coach, variant = 'full', fx }) {
  const theme = fx ? COACH_THEMES[fx] : null
  const linkLabel = variant === 'compact' ? "Jadvalni ko'rish" : 'Darsga yozilish'

  const card = (
    <Card
      padding="sm"
      hoverable={!fx}
      className={cn(
        'flex flex-col',
        theme && `relative h-full transition-shadow duration-300 group-hover:border-transparent ${theme.shadow}`,
      )}
    >
      <div className="relative">
        <SmartImage
          src={coach.image}
          alt={coach.name}
          className="aspect-[16/10] rounded-xl sm:aspect-[4/5]"
          imgStyle={coach.imagePosition ? { objectPosition: coach.imagePosition } : undefined}
          imgClassName={
            fx
              ? (coach.imagePosition ? '' : 'object-top ') + 'transition-transform duration-500 ease-out [translate:calc(var(--rx,0)*-10px)_calc(var(--ry,0)*-6px)] group-hover:scale-[1.1]'
              : undefined
          }
        />
        {fx && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
            <CoachPhotoFx fx={fx} />
          </div>
        )}
        <Badge variant="dark" size="sm" className="absolute bottom-3 left-3 bg-navy-900/85 backdrop-blur">
          {coach.role}
        </Badge>
      </div>

      {/* Sichqoncha ortidan yuruvchi yorug'lik */}
      {fx && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${theme.spot}`}
        />
      )}

      <div className="relative flex flex-1 flex-col px-1 pb-1 pt-3 sm:pt-4">
        <h3 className="relative text-base font-bold sm:text-xl">
          {coach.name}
          {fx && (
            <span
              aria-hidden="true"
              className={`absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full transition-[width] duration-500 ease-out group-hover:w-16 ${theme.bar}`}
            />
          )}
        </h3>
        <p className="mt-0.5 text-[11px] font-bold text-ocean-600 sm:text-xs">{coach.title}</p>
        <p className="mt-1.5 text-[13px] leading-snug text-navy-500 sm:mt-2 sm:text-sm sm:leading-relaxed">{coach.bio}</p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-[11px] sm:gap-3 sm:pt-4 sm:text-xs">
          {/* Haftalik soat: hoverda shkala shu soatga mos to'ladi */}
          <span
            style={fx ? { '--fill': `${Math.min(100, (coach.weeklyHours / MAX_WEEKLY_HOURS) * 100)}%` } : undefined}
            className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-lg bg-aqua-100 px-2.5 py-1.5 font-semibold sm:px-3 sm:py-2"
          >
            {fx && (
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-0 transition-[width] duration-1000 ease-out group-hover:w-[var(--fill)] ${theme.fill}`}
              />
            )}
            <History
              className={cn(
                'relative size-3.5 text-ocean-600 transition-colors duration-300',
                theme && theme.accent,
              )}
              aria-hidden="true"
            />
            <span className="relative max-sm:whitespace-nowrap">
              <span className="sm:hidden">Haftalik: {coach.weeklyHours} soat</span>
              <span className="hidden sm:inline">Haftalik: {coach.weeklyHours} dars soati</span>
            </span>
          </span>
          <Link
            to={`/jadval?murabbiy=${coach.id}#slotlar`}
            className="-my-3.5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-3.5 font-bold text-ocean-700 transition-colors hover:text-ocean-900"
          >
            {linkLabel}
            {fx ? (
              <ArrowRight
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            ) : (
              ' →'
            )}
          </Link>
        </div>
      </div>
    </Card>
  )

  if (!fx) return card

  // Mavzuli rejim: tashqi o'ram egilish, ko'tarilish va aylanuvchi chegara uchun
  return (
    <div
      {...tilt}
      className="group relative h-full rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-2"
    >
      <CoachRing fx={fx} />
      {card}
    </div>
  )
}
