"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, Car, MapPin, RefreshCw, Loader2 } from "lucide-react"

export function BookingManagement() {
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [processingId, setProcessingId] = useState<string | null>(null) 

  // 1. Fetch Bookings Function
  const fetchBookings = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/bookings')
      if (res.ok) {
        const data = await res.json()
        setBookings(data)
      }
    } catch (error) {
      console.error("Failed to load bookings", error)
    } finally {
      setLoading(false)
    }
  }

  // 2. Load on Mount
  useEffect(() => {
    fetchBookings()
  }, [])

  // 3. Handle Cancel Logic
  const handleCancel = async (bookingId: string) => {
    if (!confirm("Are you sure you want to cancel this booking?")) return;

    setProcessingId(bookingId)

    try {
      const res = await fetch(`/api/admin/bookings/${bookingId}/cancel`, {
        method: 'PATCH'
      });

      if (res.ok) {
        await fetchBookings(); 
      } else {
        alert("Failed to cancel booking. Please try again.");
      }
    } catch (error) {
      console.error("Error cancelling:", error);
      alert("An error occurred while cancelling.");
    } finally {
      setProcessingId(null);
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed": return "bg-green-100 text-green-700 hover:bg-green-100"
      case "Active": return "bg-blue-100 text-blue-700 hover:bg-blue-100"
      case "Pending": return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
      case "Cancelled": return "bg-red-100 text-red-700 hover:bg-red-100"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Booking Management</CardTitle>
          <Button variant="outline" size="icon" onClick={fetchBookings} title="Refresh Bookings">
             <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {loading && bookings.length === 0 ? (
           <div className="text-center py-12 text-muted-foreground">
             <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
             Loading Bookings...
           </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <Card key={booking.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold mb-1">Order #{booking.id.slice(-6).toUpperCase()}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span>{booking.customer}</span>
                      </div>
                    </div>
                    <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Car className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{booking.car}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{booking.location}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Pickup: {booking.pickup}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Dropoff: {booking.dropoff}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-primary">${booking.total}</span>
                      <span className="text-sm text-muted-foreground ml-1">total</span>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">View Details</Button>
                      
                      {booking.status !== "Cancelled" && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          // ✅ FIXED HOVER STYLES HERE
                          className="text-destructive border-red-200 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
                          onClick={() => handleCancel(booking.id)}
                          disabled={processingId === booking.id}
                        >
                          {processingId === booking.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            "Cancel"
                          )}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {!loading && bookings.length === 0 && (
                <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                    No bookings found.
                </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}