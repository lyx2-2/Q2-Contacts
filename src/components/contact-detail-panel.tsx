import {
  Building2,
  Globe,
  Mail,
  MapPinned,
  MessageSquareQuote,
  Phone,
  ScanSearch,
} from 'lucide-react'

import { cn, formatAddress, formatWebsite, getInitials } from '../lib/utils'
import type { Contact } from '../types/contact'

interface ContactDetailPanelProps {
  contact: Contact | null
}

function DetailRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail
  label: string
  value: string
  href?: string
}) {
  const content = href ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="break-all text-sm text-white transition hover:text-cyan-200"
    >
      {value}
    </a>
  ) : (
    <p className="text-sm text-white">{value}</p>
  )

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
        <Icon className="h-4 w-4" />
        {label}
      </div>
      {content}
    </div>
  )
}

export function ContactDetailPanel({ contact }: ContactDetailPanelProps) {
  if (!contact) {
    return (
      <aside className="rounded-[28px] border border-dashed border-white/15 bg-white/[0.03] p-6 text-left backdrop-blur">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-slate-300">
          <ScanSearch className="h-7 w-7" />
        </div>
        <h2 className="mt-5 text-xl font-semibold text-white">Pick a contact</h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Select a row or card to inspect richer details like company, address,
          geo coordinates, and quick actions.
        </p>
      </aside>
    )
  }

  return (
    <aside className="overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/55 shadow-2xl shadow-slate-950/30 backdrop-blur">
      <div className="border-b border-white/10 bg-gradient-to-br from-cyan-400/20 via-slate-950/30 to-violet-400/20 p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/10 text-lg font-semibold text-white">
            {getInitials(contact.name)}
          </div>
          <div className="min-w-0">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/80">
              Contact overview
            </p>
            <h2 className="mt-2 truncate text-2xl font-semibold text-white">
              {contact.name}
            </h2>
            <p className="mt-1 text-sm text-slate-300">@{contact.username}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Remote-ready', contact.address.city, contact.company.name].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-6">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
          <DetailRow icon={Mail} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
          <DetailRow icon={Phone} label="Phone" value={contact.phone} href={`tel:${contact.phone}`} />
          <DetailRow
            icon={Globe}
            label="Website"
            value={contact.website}
            href={formatWebsite(contact.website)}
          />
          <DetailRow
            icon={MapPinned}
            label="Address"
            value={formatAddress(contact)}
          />
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-white">
            <Building2 className="h-4 w-4 text-violet-300" />
            Company snapshot
          </div>
          <p className="mt-3 text-lg font-semibold text-white">
            {contact.company.name}
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            {contact.company.bs}
          </p>
          <div className="mt-4 rounded-2xl border border-violet-300/20 bg-violet-300/10 p-4">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-violet-200">
              <MessageSquareQuote className="h-4 w-4" />
              Catch phrase
            </div>
            <p className="mt-2 text-sm leading-6 text-violet-50">
              "{contact.company.catchPhrase}"
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { label: 'City', value: contact.address.city },
            {
              label: 'Geo coordinates',
              value: `${contact.address.geo.lat}, ${contact.address.geo.lng}`,
            },
          ].map((item) => (
            <div
              key={item.label}
              className={cn(
                'rounded-2xl border border-white/10 bg-white/[0.04] p-4',
                item.label === 'Geo coordinates' && 'sm:col-span-2 xl:col-span-1',
              )}
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                {item.label}
              </p>
              <p className="mt-2 text-sm text-white">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
