import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  Building2,
  LoaderCircle,
  MapPin,
  RefreshCcw,
  Search,
  Users,
} from 'lucide-react'

import { ContactCards } from './components/contact-cards'
import { ContactDetailPanel } from './components/contact-detail-panel'
import { ContactTable } from './components/contact-table'
import { contactMatchesSearch, fetchContacts } from './lib/contacts'
import { cn } from './lib/utils'

const ALL_CITIES = 'All cities'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCity, setSelectedCity] = useState(ALL_CITIES)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const {
    data: contacts = [],
    error,
    isError,
    isFetching,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['contacts'],
    queryFn: fetchContacts,
  })

  const stats = useMemo(
    () => [
      {
        label: 'Contacts',
        value: contacts.length,
        icon: Users,
      },
      {
        label: 'Cities',
        value: new Set(contacts.map((contact) => contact.address.city)).size,
        icon: MapPin,
      },
      {
        label: 'Companies',
        value: new Set(contacts.map((contact) => contact.company.name)).size,
        icon: Building2,
      },
    ],
    [contacts],
  )

  const cityOptions = useMemo(() => {
    const counts = new Map<string, number>()

    contacts.forEach((contact) => {
      counts.set(contact.address.city, (counts.get(contact.address.city) ?? 0) + 1)
    })

    return [
      ALL_CITIES,
      ...Array.from(counts.entries())
        .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
        .map(([city]) => city),
    ]
  }, [contacts])

  const filteredContacts = useMemo(
    () =>
      contacts.filter((contact) => {
        const matchesCity =
          selectedCity === ALL_CITIES || contact.address.city === selectedCity

        return matchesCity && contactMatchesSearch(contact, searchTerm)
      }),
    [contacts, searchTerm, selectedCity],
  )

  const effectiveSelectedId = filteredContacts.some(
    (contact) => contact.id === selectedId,
  )
    ? selectedId
    : filteredContacts[0]?.id ?? null

  const selectedContact =
    filteredContacts.find((contact) => contact.id === effectiveSelectedId) ?? null

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <header className="overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.05] shadow-2xl shadow-slate-950/20 backdrop-blur">
          <div className="grid gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(300px,420px)] lg:px-10 lg:py-10">
            <div>
              <p className="inline-flex items-center rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.28em] text-cyan-100/90">
                Q2 Real World Problem
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Contacts that feel easy to scan, search, and act on.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                Browse contacts from JSONPlaceholder with a polished dashboard,
                responsive layouts, fast filtering, and an always-available
                detail panel.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {['React', 'Tailwind CSS', 'TanStack Table', 'React Query'].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {stats.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-3xl border border-white/10 bg-slate-950/35 p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-300">{label}</p>
                    <Icon className="h-5 w-5 text-cyan-200" />
                  </div>
                  <p className="mt-6 text-3xl font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </header>

        <main className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_380px]">
          <section className="rounded-[32px] border border-white/10 bg-white/[0.04] p-4 shadow-xl shadow-slate-950/10 backdrop-blur sm:p-5">
            <div className="rounded-[28px] border border-white/10 bg-slate-950/40 p-4">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search by name, company, city, email, or phone"
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.05] py-3 pl-11 pr-4 text-sm text-white outline-none ring-0 placeholder:text-slate-500 transition focus:border-cyan-300/40 focus:bg-white/[0.08]"
                  />
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <span>{filteredContacts.length} visible</span>
                  {isFetching && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
                      <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                      Syncing
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {cityOptions.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setSelectedCity(city)}
                    className={cn(
                      'rounded-full border px-3 py-1.5 text-sm transition',
                      city === selectedCity
                        ? 'border-cyan-300/40 bg-cyan-300/10 text-cyan-100'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.06]',
                    )}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              {isLoading ? (
                <div className="grid gap-4">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="h-24 animate-pulse rounded-3xl border border-white/10 bg-white/[0.04]"
                    />
                  ))}
                </div>
              ) : isError ? (
                <div className="rounded-[28px] border border-rose-300/20 bg-rose-300/10 p-6 text-left">
                  <p className="text-sm uppercase tracking-[0.22em] text-rose-100/80">
                    Unable to load contacts
                  </p>
                  <p className="mt-3 text-sm leading-6 text-rose-50">
                    {error instanceof Error
                      ? error.message
                      : 'Something went wrong while fetching the contact list.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => void refetch()}
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-rose-200/20 bg-rose-50/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-50/20"
                  >
                    <RefreshCcw className="h-4 w-4" />
                    Try again
                  </button>
                </div>
              ) : filteredContacts.length === 0 ? (
                <div className="rounded-[28px] border border-dashed border-white/15 bg-white/[0.03] px-6 py-12 text-center">
                  <p className="text-lg font-medium text-white">No contacts found</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Try another search term or pick a different city filter.
                  </p>
                </div>
              ) : (
                <>
                  <div className="hidden md:block">
                    <ContactTable
                      contacts={filteredContacts}
                      selectedId={effectiveSelectedId}
                      onSelect={setSelectedId}
                    />
                  </div>
                  <ContactCards
                    contacts={filteredContacts}
                    selectedId={effectiveSelectedId}
                    onSelect={setSelectedId}
                  />
                </>
              )}
            </div>
          </section>

          <div className="xl:sticky xl:top-6 xl:self-start">
            <ContactDetailPanel contact={selectedContact} />
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
