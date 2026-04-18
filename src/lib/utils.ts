import { clsx, type ClassValue } from 'clsx'

import type { Contact } from '../types/contact'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function formatAddress(contact: Contact) {
  return [
    contact.address.street,
    contact.address.suite,
    contact.address.city,
    contact.address.zipcode,
  ]
    .filter(Boolean)
    .join(', ')
}

export function formatWebsite(website: string) {
  return website.startsWith('http') ? website : `https://${website}`
}
