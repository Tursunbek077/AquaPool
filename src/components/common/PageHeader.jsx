// Ichki sahifalar tepasidagi sarlavha bloki: yorliq, katta sarlavha, izoh va o'ng tomondagi qo'shimcha blok.
export default function PageHeader({ eyebrow, title, description, aside, children }) {
  return (
    <header className="bg-gradient-to-b from-aqua-100 to-aqua-50">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-6 sm:px-8 sm:pb-10 sm:pt-14">
        {eyebrow && <div className="mb-3 sm:mb-5">{eyebrow}</div>}
        <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h1>
            {description && <p className="mt-3 text-sm leading-relaxed text-navy-500 sm:mt-4 sm:text-lg">{description}</p>}
          </div>
          {aside}
        </div>
        {children}
      </div>
    </header>
  )
}
