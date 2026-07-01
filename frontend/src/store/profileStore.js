import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Editable display profile. Seeded with the demo user so the Account screen has
// content before real auth is connected; `update` merges edited fields.
export const useProfileStore = create(
  persist(
    (set) => ({
      name: 'Алишер К.',
      username: 'alisher',
      phonePrefix: '+998',
      phone: '90 123 45 67',
      country: 'UZ', // 'UZ' | 'KZ'
      telegram: '',

      update: (fields) => set((state) => ({ ...state, ...fields })),
    }),
    { name: 'labubo-profile' },
  ),
)

// First letter of the name, for the avatar circle.
export const avatarLetter = (name) => (name || '?').trim().charAt(0).toUpperCase()
