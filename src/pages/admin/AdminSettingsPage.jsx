import { useEffect, useState } from 'react'
import { Clock, Edit3, Mail, Plus, RotateCcw, Save, Trash2, UserCheck, Waves } from 'lucide-react'
import { Badge, Button, Card, Input, Modal, Select, Textarea } from '../../components/common'
import { GENDER_OPTIONS } from '../../data/initialSchedule'
import {
  getAllScheduleServices,
  getCenterSettings,
  getCoaches,
  getScheduleTemplates,
  getServices,
  resetCatalogDefaults,
  saveCenterSettings,
  saveCoaches,
  saveScheduleTemplates,
  saveServices,
  syncCatalogFromSupabase,
} from '../../services/catalogService'
import { loadContactRequests, syncContactRequestsFromSupabase } from '../../services/contactService'
import { isSupabaseConfigured } from '../../services/supabaseClient'
import { cn } from '../../utils/cn'
import { shortDate } from '../../utils/dates'
import { formatPrice } from '../../utils/formatters'

const TABS = [
  { id: 'services', label: 'Xizmatlar', icon: Waves },
  { id: 'schedule', label: 'Jadval slotlari', icon: Clock },
  { id: 'coaches', label: 'Murabbiylar', icon: UserCheck },
  { id: 'center', label: 'Markaz va murojaatlar', icon: Mail },
]

const CATEGORY_OPTIONS = [
  { value: 'adults', label: 'Kattalar' },
  { value: 'individual', label: 'Individual' },
  { value: 'kids', label: 'Bolalar akademiyasi' },
  { value: 'aqua', label: 'Akvaaerobika' },
  { value: 'spa', label: 'Spa & Sauna' },
]

const slugify = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || `item-${Date.now()}`

function ServiceFormModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(
    initial ?? {
      title: '',
      category: 'adults',
      tag: 'Mashg\'ulot',
      price: 60000,
      priceNote: "so'm",
      duration: 60,
      description: '',
      suitableFor: 'Barcha kattalar',
      capacityNote: 'Standart guruh',
    },
  )
  const [error, setError] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('Xizmat nomini kiriting')
      return
    }
    onSave({
      ...form,
      id: initial?.id ?? slugify(form.title),
      title: form.title.trim(),
      price: Math.max(0, Number(form.price) || 0),
      duration: Math.max(15, Number(form.duration) || 60),
    })
    onClose()
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={initial ? 'Xizmatni tahrirlash' : "Yangi xizmat qo'shish"}
      footer={
        <>
          <Button variant="soft" onClick={onClose}>
            Bekor qilish
          </Button>
          <Button type="submit" form="admin-service-form">
            Saqlash
          </Button>
        </>
      }
    >
      <form id="admin-service-form" onSubmit={submit} className="flex flex-col gap-3">
        <Input label="Xizmat nomi" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Select
            label="Kategoriya"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            options={CATEGORY_OPTIONS}
          />
          <Input label="Yorliq (tag)" value={form.tag} onChange={(e) => setForm({ ...form, tag: e.target.value })} />
          <Input
            label="Narxi (so'm)"
            type="number"
            min={0}
            step={5000}
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <Input
            label="Davomiyligi (daqiqa)"
            type="number"
            min={15}
            step={5}
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
          />
        </div>
        <Input
          label="Kimga mos"
          value={form.suitableFor}
          onChange={(e) => setForm({ ...form, suitableFor: e.target.value })}
        />
        <Input
          label="Qulayliklar / Izoh"
          value={form.capacityNote}
          onChange={(e) => setForm({ ...form, capacityNote: e.target.value })}
        />
        <Textarea
          label="Tavsif"
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        {error && <p className="text-xs font-semibold text-danger-600">{error}</p>}
      </form>
    </Modal>
  )
}

function SlotFormModal({ initial, services, coaches, onClose, onSave }) {
  const [form, setForm] = useState(
    initial ?? {
      title: '',
      start: '09:00',
      end: '10:00',
      lane: "Yo'lak 1-4",
      gender: 'mixed',
      coachId: coaches[0]?.id ?? '',
      serviceId: services[0]?.id ?? 'erkin-suzish',
      capacity: 15,
      baseBooked: 0,
      description: '',
    },
  )
  const [error, setError] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('Slot nomini kiriting')
      return
    }
    if (form.start >= form.end) {
      setError('Tugash vaqti boshlanish vaqtidan keyin bo‘lishi kerak')
      return
    }
    onSave({
      ...form,
      id: initial?.id ?? slugify(`${form.title}-${form.start}`),
      title: form.title.trim(),
      capacity: Math.max(1, Number(form.capacity) || 10),
      baseBooked: Math.max(0, Number(form.baseBooked) || 0),
    })
    onClose()
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={initial ? 'Slotni tahrirlash' : "Yangi jadval sloti qo'shish"}
      footer={
        <>
          <Button variant="soft" onClick={onClose}>
            Bekor qilish
          </Button>
          <Button type="submit" form="admin-slot-form">
            Saqlash
          </Button>
        </>
      }
    >
      <form id="admin-slot-form" onSubmit={submit} className="flex flex-col gap-3">
        <Input label="Mashg'ulot nomi" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Input label="Boshlanish (HH:MM)" type="time" value={form.start} onChange={(e) => setForm({ ...form, start: e.target.value })} />
          <Input label="Tugash (HH:MM)" type="time" value={form.end} onChange={(e) => setForm({ ...form, end: e.target.value })} />
          <Select
            label="Xizmat turi"
            value={form.serviceId}
            onChange={(e) => setForm({ ...form, serviceId: e.target.value })}
            options={services.map((s) => ({ value: s.id, label: s.title }))}
          />
          <Select
            label="Murabbiy"
            value={form.coachId}
            onChange={(e) => setForm({ ...form, coachId: e.target.value })}
            options={coaches.map((c) => ({ value: c.id, label: c.name }))}
          />
          <Select
            label="Kimlar uchun"
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
            options={Object.entries(GENDER_OPTIONS).map(([value, opt]) => ({ value, label: opt.label }))}
          />
          <Input
            label="Sig'im (kishi)"
            type="number"
            min={1}
            max={50}
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: e.target.value })}
          />
        </div>
        <Input label="Yo'lak / Zona" value={form.lane} onChange={(e) => setForm({ ...form, lane: e.target.value })} />
        <Textarea
          label="Qisqa tavsif"
          rows={2}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        {error && <p className="text-xs font-semibold text-danger-600">{error}</p>}
      </form>
    </Modal>
  )
}

function CoachFormModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(
    initial ?? {
      name: '',
      role: 'Murabbiy',
      title: 'Sertifikatlangan instruktor',
      direction: 'Erkin suzish',
      bio: '',
      weeklyHours: 20,
      image: '/images/coaches/farrux-rahimov.jpg',
      imagePosition: '50% 20%',
    },
  )
  const [error, setError] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('Murabbiy ismini kiriting')
      return
    }
    onSave({
      ...form,
      id: initial?.id ?? slugify(form.name),
      name: form.name.trim(),
      weeklyHours: Math.max(1, Number(form.weeklyHours) || 15),
    })
    onClose()
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={initial ? 'Murabbiyni tahrirlash' : "Yangi murabbiy qo'shish"}
      footer={
        <>
          <Button variant="soft" onClick={onClose}>
            Bekor qilish
          </Button>
          <Button type="submit" form="admin-coach-form">
            Saqlash
          </Button>
        </>
      }
    >
      <form id="admin-coach-form" onSubmit={submit} className="flex flex-col gap-3">
        <Input label="F.I.Sh." value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Input label="Lavozimi" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          <Input
            label="Haftalik dars soati"
            type="number"
            min={1}
            max={60}
            value={form.weeklyHours}
            onChange={(e) => setForm({ ...form, weeklyHours: e.target.value })}
          />
        </div>
        <Input label="Unvon / Litsenziya" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <Input label="Yo'nalish" value={form.direction} onChange={(e) => setForm({ ...form, direction: e.target.value })} />
        <Textarea label="Qisqacha bio" rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
        {error && <p className="text-xs font-semibold text-danger-600">{error}</p>}
      </form>
    </Modal>
  )
}

export default function AdminSettingsPage() {
  const [tab, setTab] = useState('services')
  const [services, setServices] = useState(getServices)
  const [coaches, setCoaches] = useState(getCoaches)
  const [slots, setSlots] = useState(getScheduleTemplates)
  const [center, setCenter] = useState(getCenterSettings)
  const [requests, setRequests] = useState(loadContactRequests)
  const [savedBanner, setSavedBanner] = useState('')

  useEffect(() => {
    if (!isSupabaseConfigured) return
    syncCatalogFromSupabase()
      .then(() => {
        setServices(getServices())
        setCoaches(getCoaches())
        setSlots(getScheduleTemplates())
        setCenter(getCenterSettings())
      })
      .catch(() => {})
    syncContactRequestsFromSupabase().then(setRequests).catch(() => {})
  }, [])

  const [serviceModal, setServiceModal] = useState(null) // null | { item }
  const [slotModal, setSlotModal] = useState(null)
  const [coachModal, setCoachModal] = useState(null)

  const allScheduleServices = getAllScheduleServices()

  function flash(msg) {
    setSavedBanner(msg)
    setTimeout(() => setSavedBanner(''), 3000)
  }

  function upsertService(item) {
    const exists = services.some((s) => s.id === item.id)
    const next = exists ? services.map((s) => (s.id === item.id ? item : s)) : [...services, item]
    setServices(saveServices(next))
    flash('Xizmatlar katalogi yangilandi')
  }

  function removeService(id) {
    setServices(saveServices(services.filter((s) => s.id !== id)))
    flash("Xizmat o'chirildi")
  }

  function upsertSlot(item) {
    const exists = slots.some((s) => s.id === item.id)
    const next = exists ? slots.map((s) => (s.id === item.id ? item : s)) : [...slots, item]
    setSlots(saveScheduleTemplates(next))
    flash('Jadval slotlari yangilandi')
  }

  function removeSlot(id) {
    setSlots(saveScheduleTemplates(slots.filter((s) => s.id !== id)))
    flash("Slot o'chirildi")
  }

  function upsertCoach(item) {
    const exists = coaches.some((c) => c.id === item.id)
    const next = exists ? coaches.map((c) => (c.id === item.id ? item : c)) : [...coaches, item]
    setCoaches(saveCoaches(next))
    flash("Murabbiylar ro'yxati yangilandi")
  }

  function removeCoach(id) {
    setCoaches(saveCoaches(coaches.filter((c) => c.id !== id)))
    flash("Murabbiy o'chirildi")
  }

  function handleSaveCenter(e) {
    e.preventDefault()
    setCenter(saveCenterSettings(center))
    flash('Markaz sozlamalari saqlandi')
  }

  function handleResetDefaults() {
    resetCatalogDefaults()
    setServices(getServices())
    setCoaches(getCoaches())
    setSlots(getScheduleTemplates())
    setCenter(getCenterSettings())
    flash('Barcha katalog ma’lumotlari standart holatga qaytarildi')
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">Sozlamalar</h1>
          <p className="text-xs text-navy-500 sm:text-sm">
            Xizmatlar, narxlar, jadval slotlari va murabbiylarni boshqarish. O&apos;zgarishlar saytda darhol aks etadi.
          </p>
        </div>
        <Button variant="soft" size="sm" leftIcon={<RotateCcw className="size-4" />} onClick={handleResetDefaults}>
          Standartga qaytarish
        </Button>
      </div>

      {savedBanner && (
        <p role="status" className="rounded-xl bg-success-50 px-4 py-2.5 text-xs font-semibold text-success-600 sm:text-sm">
          {savedBanner}
        </p>
      )}

      {/* Tablar */}
      <div className="flex flex-wrap gap-2">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              'inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm',
              tab === id ? 'bg-ocean-600 text-white shadow-sm' : 'bg-white text-navy-700 hover:bg-aqua-200',
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {tab === 'services' && (
        <Card padding="none" className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-aqua-300 px-4 py-3 sm:px-6">
            <h2 className="text-base font-bold">Xizmatlar va narxlar ({services.length})</h2>
            <Button size="xs" leftIcon={<Plus className="size-3.5" />} onClick={() => setServiceModal({})}>
              Xizmat qo&apos;shish
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-aqua-100 text-[11px] font-bold uppercase tracking-wider text-navy-500">
                <tr>
                  <th className="px-4 py-2.5">Xizmat</th>
                  <th className="px-4 py-2.5">Yorliq</th>
                  <th className="px-4 py-2.5">Vaqt</th>
                  <th className="px-4 py-2.5 text-right">Narxi</th>
                  <th className="px-4 py-2.5 text-right">Amal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-aqua-200">
                {services.map((s) => (
                  <tr key={s.id} className="hover:bg-aqua-50">
                    <td className="px-4 py-2.5 font-semibold text-navy-900">{s.title}</td>
                    <td className="px-4 py-2.5 text-navy-600">{s.tag}</td>
                    <td className="px-4 py-2.5 font-mono text-navy-700">{s.duration} daq</td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-ocean-700">
                      {formatPrice(s.price)} {s.priceNote}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <div className="inline-flex gap-1.5">
                        <Button size="xs" variant="soft" onClick={() => setServiceModal({ item: s })} aria-label="Tahrirlash">
                          <Edit3 className="size-3.5" aria-hidden="true" />
                        </Button>
                        <Button size="xs" variant="danger" onClick={() => removeService(s.id)} aria-label="O'chirish">
                          <Trash2 className="size-3.5" aria-hidden="true" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'schedule' && (
        <Card padding="none" className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-aqua-300 px-4 py-3 sm:px-6">
            <h2 className="text-base font-bold">Kunlik jadval slotlari ({slots.length})</h2>
            <Button size="xs" leftIcon={<Plus className="size-3.5" />} onClick={() => setSlotModal({})}>
              Slot qo&apos;shish
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-aqua-100 text-[11px] font-bold uppercase tracking-wider text-navy-500">
                <tr>
                  <th className="px-4 py-2.5">Vaqt</th>
                  <th className="px-4 py-2.5">Mashg&apos;ulot</th>
                  <th className="px-4 py-2.5">Murabbiy</th>
                  <th className="px-4 py-2.5">Guruh</th>
                  <th className="px-4 py-2.5 text-center">Sig&apos;im</th>
                  <th className="px-4 py-2.5 text-right">Amal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-aqua-200">
                {[...slots]
                  .sort((a, b) => a.start.localeCompare(b.start))
                  .map((slot) => {
                    const coach = coaches.find((c) => c.id === slot.coachId)
                    return (
                      <tr key={slot.id} className="hover:bg-aqua-50">
                        <td className="whitespace-nowrap px-4 py-2.5 font-mono font-bold text-navy-900">
                          {slot.start} - {slot.end}
                        </td>
                        <td className="px-4 py-2.5">
                          <p className="font-semibold text-navy-900">{slot.title}</p>
                          <p className="text-[11px] text-navy-500">{slot.lane}</p>
                        </td>
                        <td className="px-4 py-2.5 text-navy-700">{coach?.name ?? '—'}</td>
                        <td className="px-4 py-2.5">
                          <Badge variant={slot.gender === 'mixed' ? 'neutral' : 'ocean'} size="sm">
                            {GENDER_OPTIONS[slot.gender]?.filterLabel ?? slot.gender}
                          </Badge>
                        </td>
                        <td className="px-4 py-2.5 text-center font-mono font-bold">{slot.capacity}</td>
                        <td className="px-4 py-2.5 text-right">
                          <div className="inline-flex gap-1.5">
                            <Button size="xs" variant="soft" onClick={() => setSlotModal({ item: slot })} aria-label="Tahrirlash">
                              <Edit3 className="size-3.5" aria-hidden="true" />
                            </Button>
                            <Button size="xs" variant="danger" onClick={() => removeSlot(slot.id)} aria-label="O'chirish">
                              <Trash2 className="size-3.5" aria-hidden="true" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'coaches' && (
        <div className="flex flex-col gap-4">
          <div className="flex justify-end">
            <Button size="sm" leftIcon={<Plus className="size-4" />} onClick={() => setCoachModal({})}>
              Murabbiy qo&apos;shish
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coaches.map((c) => (
              <Card key={c.id} padding="sm" className="flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-navy-900">{c.name}</h3>
                      <p className="text-xs font-semibold text-ocean-700">{c.role}</p>
                    </div>
                    <Badge variant="neutral" size="sm">
                      {c.weeklyHours} soat/hafta
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs font-medium text-navy-700">{c.title}</p>
                  <p className="mt-1 text-xs text-navy-500">{c.bio}</p>
                </div>
                <div className="flex justify-end gap-2 border-t border-aqua-200 pt-3">
                  <Button size="xs" variant="soft" onClick={() => setCoachModal({ item: c })} leftIcon={<Edit3 className="size-3.5" />}>
                    Tahrirlash
                  </Button>
                  <Button size="xs" variant="danger" onClick={() => removeCoach(c.id)} aria-label="O'chirish">
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === 'center' && (
        <div className="grid gap-4 lg:grid-cols-[1fr_1.3fr]">
          <Card padding="sm" className="sm:p-6">
            <h2 className="text-base font-bold">Markaz ish vaqti va aloqa</h2>
            <form onSubmit={handleSaveCenter} className="mt-4 flex flex-col gap-3">
              <Input
                label="Ish vaqti"
                value={center.workHours}
                onChange={(e) => setCenter({ ...center, workHours: e.target.value })}
              />
              <Input
                label="Telefon raqami"
                value={center.phone}
                onChange={(e) => setCenter({ ...center, phone: e.target.value })}
              />
              <Input
                label="Manzil"
                value={center.address}
                onChange={(e) => setCenter({ ...center, address: e.target.value })}
              />
              <Button type="submit" size="sm" className="self-start" leftIcon={<Save className="size-4" />}>
                Saqlash
              </Button>
            </form>
          </Card>

          <Card padding="none" className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-aqua-300 px-4 py-3 sm:px-6">
              <h2 className="text-base font-bold">Saytdan kelgan murojaatlar ({requests.length})</h2>
            </div>
            {requests.length === 0 ? (
              <p className="p-6 text-center text-xs text-navy-500">
                Hozircha qo&apos;ng&apos;iroq so&apos;rovi, aloqa xabari yoki obuna kelmagan.
              </p>
            ) : (
              <ul className="divide-y divide-aqua-200">
                {requests.slice(0, 12).map((req) => (
                  <li key={req.id} className="flex items-start justify-between gap-3 px-4 py-3 text-xs sm:px-6">
                    <div>
                      <p className="font-bold text-navy-900">
                        {req.kind === 'callback'
                          ? "Qo'ng'iroq so'rovi"
                          : req.kind === 'newsletter'
                            ? 'Email obuna'
                            : req.name || 'Xabar'}
                      </p>
                      <p className="text-navy-600">{req.phone || req.email}</p>
                      {req.message && <p className="mt-1 text-navy-500">{req.message}</p>}
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-navy-400">
                      {shortDate(req.createdAt.slice(0, 10))}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      )}

      {serviceModal && (
        <ServiceFormModal
          initial={serviceModal.item}
          onClose={() => setServiceModal(null)}
          onSave={upsertService}
        />
      )}

      {slotModal && (
        <SlotFormModal
          initial={slotModal.item}
          services={allScheduleServices}
          coaches={coaches}
          onClose={() => setSlotModal(null)}
          onSave={upsertSlot}
        />
      )}

      {coachModal && (
        <CoachFormModal
          initial={coachModal.item}
          onClose={() => setCoachModal(null)}
          onSave={upsertCoach}
        />
      )}
    </div>
  )
}
