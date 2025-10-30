"use client"

import Link from "next/link"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Car, CreditCard, User, Star, Settings } from "lucide-react"
import { useState, useEffect } from "react"

// Import your data and types
import { type Car as CarType } from "@/lib/car-data"
import { getUser, type User as UserType } from "@/lib/users"

export function UserDashboard() {
  const [user, setUser] = useState<UserType | null>(null)
  const [activeBookingsCount, setActiveBookingsCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Fetch user data
    const userData = getUser()
    setUser(userData)
    
    if (userData && userData.upcomingBookings) {
      // Calculate active bookings count from upcoming bookings
      setActiveBookingsCount(userData.upcomingBookings.length)
    } else {
      setActiveBookingsCount(0)
    }
    
    setIsLoading(false)
  }, [])

  // Helper function to format booking dates and calculate total
  const getBookingDetails = (car: CarType) => {
    // You might want to store actual booking dates in your Car data or user data
    // For now, using placeholder dates based on car ID
    const baseDate = new Date()
    const pickupDate = new Date(baseDate)
    pickupDate.setDate(baseDate.getDate() + car.id)
    
    const dropoffDate = new Date(pickupDate)
    dropoffDate.setDate(pickupDate.getDate() + 5) // 5-day rental
    
    const locations = ["Sydney Airport", "Sydney CBD", "Bondi Beach", "Manly Beach"]
    const location = locations[car.id % locations.length]
    
    // Calculate total based on car price and 5-day rental
    const total = car.price * 5

    return {
      pickup: pickupDate.toISOString().split('T')[0],
      dropoff: dropoffDate.toISOString().split('T')[0],
      location,
      total
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">User not found</p>
        </div>
      </div>
    )
  }

  // Safe access to bookings with fallbacks
  const upcomingBookings = user.upcomingBookings || []
  const pastBookings = user.pastBookings || []

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">My Dashboard</h1>
          <p className="text-muted-foreground">Manage your bookings and account</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Bookings</p>
                <p className="text-3xl font-bold">{activeBookingsCount}</p>
              </div>
              <Car className="h-10 w-10 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Trips</p>
                <p className="text-3xl font-bold">{user.totalTrips || 0}</p>
              </div>
              <Calendar className="h-10 w-10 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Loyalty Points</p>
                <p className="text-3xl font-bold">{(user.loyaltyPoints || 0).toLocaleString()}</p>
              </div>
              <Star className="h-10 w-10 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
                <p className="text-3xl font-bold">${user.totalSpent || 0}</p>
              </div>
              <CreditCard className="h-10 w-10 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-6">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming Bookings</TabsTrigger>
          <TabsTrigger value="past">Past Bookings</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingBookings.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No upcoming bookings</p>
                <Link href="/cars">
                  <Button className="mt-4 bg-primary hover:bg-primary/90">
                    Browse Cars
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            upcomingBookings.map((car) => {
              const bookingDetails = getBookingDetails(car)
              
              return (
                <Card key={car.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <img
                        src={car.image || "/placeholder.svg"}
                        alt={car.name}
                        className="w-full md:w-48 h-32 object-cover rounded-lg"
                      />

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold mb-1">{car.name}</h3>
                            <p className="text-sm text-muted-foreground">Booking #{car.id}</p>
                          </div>
                          <Badge className="bg-accent text-accent-foreground">Confirmed</Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <p className="text-sm font-medium">Pickup</p>
                              <p className="text-sm text-muted-foreground">{bookingDetails.pickup}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <p className="text-sm font-medium">Dropoff</p>
                              <p className="text-sm text-muted-foreground">{bookingDetails.dropoff}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Car className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <p className="text-sm font-medium">Location</p>
                              <p className="text-sm text-muted-foreground">{bookingDetails.location}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-2xl font-bold text-primary">${bookingDetails.total}</span>
                            <span className="text-sm text-muted-foreground ml-1">total</span>
                          </div>

                          <div className="flex gap-2">
                            <Button variant="outline">Modify</Button>
                            <Button variant="outline" className="text-destructive bg-transparent">
                              Cancel
                            </Button>
                            <Button className="bg-primary hover:bg-primary/90">View Details</Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastBookings.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No past bookings</p>
              </CardContent>
            </Card>
          ) : (
            pastBookings.map((car) => {
              const bookingDetails = getBookingDetails(car)
              
              return (
                <Card key={car.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <img
                        src={car.image || "/placeholder.svg"}
                        alt={car.name}
                        className="w-full md:w-48 h-32 object-cover rounded-lg"
                      />

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold mb-1">{car.name}</h3>
                            <p className="text-sm text-muted-foreground">Booking #{car.id}</p>
                          </div>
                          <Badge variant="secondary">Completed</Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <p className="text-sm font-medium">Pickup</p>
                              <p className="text-sm text-muted-foreground">{bookingDetails.pickup}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <p className="text-sm font-medium">Dropoff</p>
                              <p className="text-sm text-muted-foreground">{bookingDetails.dropoff}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Car className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <p className="text-sm font-medium">Location</p>
                              <p className="text-sm text-muted-foreground">{bookingDetails.location}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-2xl font-bold">${bookingDetails.total}</span>
                            <span className="text-sm text-muted-foreground ml-1">total</span>
                          </div>

                          <div className="flex gap-2">
                            <Button variant="outline">View Receipt</Button>
                            <Button className="bg-primary hover:bg-primary/90">Book Again</Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </TabsContent>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-12 w-12 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">{user.name || "No name"}</h3>
                  <p className="text-muted-foreground">{user.email || "No email"}</p>
                  <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                    Edit Profile
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Phone Number</Label>
                  <p className="text-muted-foreground">{user.phone || "No phone number"}</p>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">Driver's License</Label>
                  <p className="text-muted-foreground">{user.license || "No license"}</p>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">Member Since</Label>
                  <p className="text-muted-foreground">{user.memberSince || "Unknown"}</p>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">Loyalty Tier</Label>
                  <Badge className="bg-accent text-accent-foreground">{user.loyaltyTier || "No tier"}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}