// lib/user.ts
import { Car } from "./car-data"
import { allCars } from "./car-data"
export interface User {
  id: number
  name: string
  email: string
  phone: string
  license: string
  memberSince: string
  loyaltyTier: string
  loyaltyPoints: number
  totalTrips: number
  totalSpent: number
  upcomingBookings: Car[]
  pastBookings: Car[]
}

export const upcoming = allCars.filter(x=>x.isBooked === true)
export const past = allCars.filter(x => x.id ===8 )

const mockUser: User = {
  id: 1,
  name: "John Doe",
  email: "john.doe@example.com",
  phone: "+1 (555) 123-4567",
  license: "DL123456789",
  memberSince: "January 2023",
  loyaltyTier: "Bronze Member",
  loyaltyPoints: 163,
  totalTrips: 1,
  totalSpent: 240,
  upcomingBookings: upcoming,
  pastBookings: past
}

export function getUser(): User | null {
  // In a real application, you would fetch this from your database
  // For now, return mock data
  return mockUser
}

export function updateUser(updatedUser: Partial<User>): User {
  // In a real application, you would update the user in your database
  // For now, return the updated mock data
  return { ...mockUser, ...updatedUser }
}