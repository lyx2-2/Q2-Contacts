import type { Contact } from '../types/contact'

const CONTACTS_ENDPOINT = 'https://jsonplaceholder.typicode.com/users'

export async function fetchContacts(): Promise<Contact[]> {
  const response = await fetch(CONTACTS_ENDPOINT)

  if (!response.ok) {
    throw new Error('Unable to load contacts at the moment.')
  }

  return (await response.json()) as Contact[]
}

export function contactMatchesSearch(contact: Contact, searchTerm: string) {
  const normalizedTerm = searchTerm.trim().toLowerCase()

  if (!normalizedTerm) {
    return true
  }

  const haystack = [
    contact.name,
    contact.username,
    contact.email,
    contact.phone,
    contact.website,
    contact.company.name,
    contact.company.catchPhrase,
    contact.address.city,
  ]
    .join(' ')
    .toLowerCase()

  return haystack.includes(normalizedTerm)
}
