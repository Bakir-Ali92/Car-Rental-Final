"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, Car, MapPin, RefreshCw, Loader2, DollarSign } from "lucide-react"
import { format } from "date-fns" // ✅ Make sure to import this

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
    switch (status?.toLowerCase()) {
      case "confirmed": return "bg-green-100 text-green-700 hover:bg-green-100"
      case "active": return "bg-blue-100 text-blue-700 hover:bg-blue-100"
      case "completed": return "bg-gray-100 text-gray-700 hover:bg-gray-100"
      case "cancelled": return "bg-red-100 text-red-700 hover:bg-red-100"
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
              <Card key={booking._id}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start mb-4 gap-4">
                    <div>
                      <h3 className="text-lg font-bold mb-1">
                        Order #{booking._id.slice(-6).toUpperCase()}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span>{booking.user?.name || "Unknown User"}</span>
                        <span className="text-xs">({booking.user?.email})</span>
                      </div>
                    </div>
                    <Badge className={getStatusColor(booking.status)}>{booking.status || 'Confirmed'}</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* Car Details */}
                    <div className="flex items-center gap-2">
                      <Car className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{booking.car?.name || "Deleted Car"}</p>
                        <p className="text-xs text-muted-foreground">{booking.car?.category}</p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">${booking.totalPrice}</p>
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">
                          From: {booking.startDate ? format(new Date(booking.startDate), 'MMM dd, yyyy') : 'N/A'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">
                          To: {booking.endDate ? format(new Date(booking.endDate), 'MMM dd, yyyy') : 'N/A'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end gap-2 pt-2 border-t">
                     {booking.status !== "cancelled" && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-destructive border-red-200 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
                          onClick={() => handleCancel(booking._id)}
                          disabled={processingId === booking._id}
                        >
                          {processingId === booking._id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            "Cancel Booking"
                          )}
                        </Button>
                      )}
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