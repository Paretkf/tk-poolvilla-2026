export interface Villa {
  id: string
  name: string
  location: string
  pricePerNight: number
  maxGuests: number
  bedrooms: number
  bathrooms: number
  image: string
  images: string[]
  amenities: string[]
  votes: string[] // List of friend names/ids who voted
  bookingUrl?: string
  description: string
  highlight?: string
}

export type FriendStatus = 'confirmed' | 'deciding' | 'declined'

export interface Friend {
  id: string
  name: string
  avatar: string
  status: FriendStatus
  paidAmount: number
}

export interface ExpenseItem {
  id: string
  title: string
  amount: number
  category: 'villa' | 'food' | 'activity' | 'transport'
}

export interface TripInfo {
  title: string
  date: string
  location: string
  targetDate: string // YYYY-MM-DD for countdown
  stayNights: number
}
