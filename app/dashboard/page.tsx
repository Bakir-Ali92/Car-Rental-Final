"use client"

import { useEffect, useState } from "react"
// We don't need useRouter for the logout anymore
import { useRouter } from "next/navigation" 
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, CreditCard, User as UserIcon, Loader2, CalendarRange, Clock, DollarSign, LogOut } from "lucide-react"
import { format } from "date-fns" 

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadUserData() {
      const storedUser = localStorage.getItem("currentUser")
      
      if (!storedUser) {
        router.push("/login")
        return
      }

      const localUser = JSON.parse(storedUser)
      
      try {
        const res = await fetch(`/api/users/${localUser._id}`)
        if (res.ok) {
          const freshData = await res.json()
          setUser(freshData)
        } else {
          setUser(localUser)
        }
      } catch (error) {
        console.error("Failed to load dashboard data", error)
      } finally {
        setLoading(false)
      }
    }

    loadUserData()
  }, [router])

  // ✅ FIXED LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    // Forces a hard refresh so the Header updates immediately
    window.location.href = "/"
  }

  if (loading) return (
    <div className="flex h-screen items-center justify-center gap-2">
      <Loader2 className="h-6 w-6 animate-spin text-primary" />
      <span>Loading Dashboard...</span>
    </div>
  )

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome Section */}
        <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h2>
            <p className="text-gray-500 mt-1">Manage your bookings and view your loyalty status.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center p-4 justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Loyalty Status</CardTitle>
              <UserIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold p-4 text-blue-600">{user.loyaltyTier || "Bronze Member"}</div>
              <p className="text-xs text-muted-foreground mt-1">Earn points to upgrade</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center p-4 justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Points</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{user.loyaltyPoints || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">Available to redeem</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center p-4 justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Member Since</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{user.memberSince || "Dec 2025"}</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Personal Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader className="p-4">
                <CardTitle>Profile Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <p className="font-medium break-all">{user.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Phone</label>
                  <p className="font-medium">{user.phone || "No phone added"}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Driver's License</label>
                  <p className="font-medium">{user.license || "No license added"}</p>
                </div>

                {/* Logout Button */}
                <div className="pt-4 mt-4 border-t">
                  <Button 
                    variant="outline" 
                    className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/20" 
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Log Out
                  </Button>
                </div>

              </CardContent>
            </Card>
          </div>

          {/* Right Column: Bookings Tabs */}
          <div className="lg:col-span-2">
            <Card className="h-full border-none shadow-none bg-transparent">
              <Tabs defaultValue="upcoming" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-4 bg-white border">
                  <TabsTrigger value="upcoming">Upcoming Trips</TabsTrigger>
                  <TabsTrigger value="history">History</TabsTrigger>
                </TabsList>
                
                <TabsContent value="upcoming">
                  {user.upcomingBookings && user.upcomingBookings.length > 0 ? (
                    <div className="space-y-4">
                      {user.upcomingBookings.map((booking: any) => (
                        booking.car && (
                          <Card key={booking._id} className="overflow-hidden bg-white hover:shadow-md transition-shadow">
                            <div className="flex flex-col sm:flex-row">
                              <div className="sm:w-48 h-48 sm:h-auto bg-gray-100 relative">
                                <img 
                                  src={booking.car.image || "/placeholder.svg"} 
                                  alt={booking.car.name} 
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="p-5 flex-1 flex flex-col justify-between">
                                <div>
                                  <div className="flex justify-between items-start mb-2">
                                    <div>
                                      <h3 className="font-bold text-lg">{booking.car.name}</h3>
                                      <Badge variant="secondary" className="mt-1">{booking.car.category}</Badge>
                                    </div>
                                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">
                                      {booking.status || 'Confirmed'}
                                    </Badge>
                                  </div>

                                  <div className="space-y-2 mt-4">
                                    <div className="flex items-center text-sm text-gray-600">
                                      <CalendarRange className="h-4 w-4 mr-2 text-primary" />
                                      <span className="font-medium">
                                        {format(new Date(booking.startDate), 'MMM dd')} - {format(new Date(booking.endDate), 'MMM dd, yyyy')}
                                      </span>
                                    </div>
                                    
                                    <div className="flex items-center text-sm text-gray-600">
                                      <DollarSign className="h-4 w-4 mr-2 text-primary" />
                                      <span>Total Paid: </span>
                                      <span className="ml-1 font-bold text-gray-900">${booking.totalPrice}</span>
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="mt-4 pt-4 border-t flex justify-end">
                                  <Button variant="outline" size="sm" asChild>
                                    <Link href={`/cars/${booking.car.id}`}>View Car Details</Link>
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </Card>
                        )
                      ))}
                    </div>
                  ) : (
                    <Card className="py-12 flex flex-col items-center justify-center text-center border-dashed bg-white">
                      <MapPin className="h-10 w-10 text-gray-300 mb-3" />
                      <p className="text-gray-500 font-medium">No upcoming trips</p>
                      <Button asChild className="mt-4">
                        <Link href="/cars">Browse Available Cars</Link>
                      </Button>
                    </Card>
                  )}
                </TabsContent>
                
                <TabsContent value="history">
                    <Card className="py-12 flex flex-col items-center justify-center text-center border-dashed bg-white">
                      <Clock className="h-10 w-10 text-gray-300 mb-3" />
                      <p className="text-gray-500">No past rental history found.</p>
                    </Card>
                </TabsContent>
              </Tabs>
            </Card>
          </div>

        </div>
      </div>
    </div>
  )
}