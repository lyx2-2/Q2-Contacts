import { Building2, Mail, MapPin, Phone } from 'lucide-react'

import { cn, getInitials } from '../lib/utils'
import type { Contact } from '../types/contact'

interface ContactCardsProps {
  contacts: Contact[]
  selectedId: number | null
  onSelect: (contactId: number) => void
}

export function ContactCards({
  contacts,
  selectedId,
  onSelect,
}: ContactCardsProps) {
  return (
    <div className="grid gap-4 md:hidden">
      {contacts.map((contact) => {
        const isSelected = contact.id === selectedId

        return (
          <button
            key={contact.id}
            type="button"
            onClick={() => onSelect(contact.id)}
            className={cn(
              'rounded-3xl border p-4 text-left transition',
              isSelected
                ? 'border-cyan-300/40 bg-cyan-300/10 shadow-lg shadow-cyan-500/10'
                : 'border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.06]',
            )}
          >
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/15 text-sm font-semibold text-cyan-200">
                {getInitials(contact.name)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-white">
                      {contact.name}
                    </h3>
                    <p className="truncate text-sm text-slate-400">
                      @{contact.username}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-300">
                    {contact.website}
                  </span>
                </div>
                <div className="mt-4 space-y-2 text-sm text-slate-300">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-slate-500" />
                    <span className="truncate">{contact.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-slate-500" />
                    <span className="truncate">{contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-violet-300" />
                    <span className="truncate">{contact.company.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-emerald-300" />
                    <span className="truncate">{contact.address.city}</span>
                  </div>
                </div>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}
