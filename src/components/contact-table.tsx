import { useMemo, useState } from 'react'
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table'
import { ArrowUpDown, Building2, MapPin, Mail, Phone } from 'lucide-react'

import { cn, getInitials } from '../lib/utils'
import type { Contact } from '../types/contact'

interface ContactTableProps {
  contacts: Contact[]
  selectedId: number | null
  onSelect: (contactId: number) => void
}

export function ContactTable({
  contacts,
  selectedId,
  onSelect,
}: ContactTableProps) {
  const [sorting, setSorting] = useState<SortingState>([
    { id: 'name', desc: false },
  ])

  const columns = useMemo<ColumnDef<Contact>[]>(
    () => [
      {
        accessorKey: 'name',
        header: ({ column }) => (
          <button
            type="button"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            className="flex items-center gap-2 font-medium text-slate-200 transition hover:text-white"
          >
            Contact
            <ArrowUpDown className="h-4 w-4 text-slate-400" />
          </button>
        ),
        cell: ({ row }) => {
          const contact = row.original

          return (
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/15 text-sm font-semibold text-cyan-200">
                {getInitials(contact.name)}
              </div>
              <div className="min-w-0">
                <p className="truncate font-semibold text-white">{contact.name}</p>
                <p className="truncate text-sm text-slate-400">@{contact.username}</p>
              </div>
            </div>
          )
        },
      },
      {
        id: 'contact',
        header: 'Reach',
        cell: ({ row }) => {
          const contact = row.original

          return (
            <div className="space-y-1 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-slate-500" />
                <span className="truncate">{contact.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Phone className="h-3.5 w-3.5 text-slate-500" />
                <span className="truncate">{contact.phone}</span>
              </div>
            </div>
          )
        },
      },
      {
        accessorFn: (contact) => contact.company.name,
        id: 'company',
        header: ({ column }) => (
          <button
            type="button"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            className="flex items-center gap-2 font-medium text-slate-200 transition hover:text-white"
          >
            Company
            <ArrowUpDown className="h-4 w-4 text-slate-400" />
          </button>
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Building2 className="h-4 w-4 text-violet-300" />
            <span>{row.original.company.name}</span>
          </div>
        ),
      },
      {
        accessorFn: (contact) => contact.address.city,
        id: 'city',
        header: ({ column }) => (
          <button
            type="button"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            className="flex items-center gap-2 font-medium text-slate-200 transition hover:text-white"
          >
            City
            <ArrowUpDown className="h-4 w-4 text-slate-400" />
          </button>
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <MapPin className="h-4 w-4 text-emerald-300" />
            <span>{row.original.address.city}</span>
          </div>
        ),
      },
      {
        accessorKey: 'website',
        header: 'Website',
        cell: ({ getValue }) => (
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-slate-200">
            {String(getValue())}
          </span>
        ),
      },
    ],
    [],
  )

  // TanStack Table exposes runtime helpers that trigger this lint warning.
  // Using the hook here is the intended integration pattern.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: contacts,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/40">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-white/10 text-left">
          <thead className="bg-white/[0.04] text-sm text-slate-300">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-5 py-4 font-medium">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-white/5">
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className={cn(
                  'cursor-pointer transition hover:bg-white/[0.04]',
                  row.original.id === selectedId && 'bg-cyan-400/10',
                )}
                onClick={() => onSelect(row.original.id)}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-5 py-4 align-middle">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
