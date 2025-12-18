"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Star, CalendarIcon, Shield, ChevronLeft, Loader2, Check } from "lucide-react"
import { format, differenceInCalendarDays } from "date-fns" // ✅ Use date-fns for accurate days
import { cn } from "@/lib/utils"

// 1. Define the Props Interface
interface CarDetailsViewProps {
  car: any
  similarCars: any[]
}

// 2. Accept props in the function
export function CarDetailsView({ car, similarCars }: CarDetailsViewProps) {
  const router = useRouter()
  
  // 3. State for Booking
  const [pickupDate, setPickupDate] = useState<Date>()
  const [returnDate, setReturnDate] = useState<Date>()
  const [isBooking, setIsBooking] = useState(false)

  // 4. Calculate Total Days & Price (Dynamic)
  // Logic: If dates are set, calculate diff. If same day, default to 1 day.
  let totalDays = 0
  if (pickupDate && returnDate) {
    const diff = differenceInCalendarDays(returnDate, pickupDate)
    totalDays = diff === 0 ? 1 : diff // Enforce minimum 1 day
  }

  const rentalPrice = totalDays * (car ? car.price : 0)
  const serviceFee = 25
  const finalTotal = rentalPrice + serviceFee

  // 5. Handle Booking Logic
  const handleBooking = async () => {
    // A. Check Auth
    const userJson = localStorage.getItem("currentUser")
    if (!userJson) {
      alert("Please log in to book a car!")
      router.push("/login")
      return
    }

    const user = JSON.parse(userJson)

    setIsBooking(true)
    try {
      // B. Send Data to API
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user._id, 
          carId: car._id,   
          startDate: pickupDate,
          endDate: returnDate,
          totalPrice: finalTotal // ✅ Sending the calculated total
        })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Booking failed")
      }

      alert("Booking Successful! You can view it in your Dashboard.")
      router.push("/dashboard")
      
    } catch (error: any) {
      console.error("Booking Error:", error)
      alert(error.message || "Booking failed. Please try again.")
    } finally {
      setIsBooking(false)
    }
  }

  if (!car) return <div className="text-center py-20">Car data missing</div>

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/cars"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to all vehicles
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="overflow-hidden">
              <div className="relative">
                <img src={car.image || "/placeholder.svg"} alt={car.name} className="w-full h-96 object-cover" />
                {car.isBooked && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="bg-red-600 text-white px-6 py-2 rounded-full font-bold text-lg">BOOKED</span>
                  </div>
                )}
                {car.badge && !car.isBooked && (
                  <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground text-base px-4 py-2">
                    {car.badge}
                  </Badge>
                )}
              </div>

              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl font-bold">{car.name}</h1>
                      <Badge variant="outline">{car.category}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span>{car.year || "2024"}</span>
                      <span>•</span>
                      <span>{car.fuelType || "Petrol"}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-xl font-bold">
                        {car.customerReviews && car.customerReviews.length > 0 ? (
                            car.customerReviews.reduce((sum: number, review: any) => sum + review.rating, 0) /
                            car.customerReviews.length
                            ).toFixed(1)
                            : "New"}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{car.description}</p>
              </CardContent>
            </Card>

            {/* Render Similar Cars */}
            {similarCars.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Similar Vehicles</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {similarCars.map((similarCar) => (
                    <Link key={similarCar._id} href={`/cars/${similarCar.id}`}>
                      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                        <img src={similarCar.image || "/placeholder.svg"} className="w-full h-40 object-cover" />
                        <CardContent className="p-4">
                          <h3 className="font-bold mb-2">{similarCar.name}</h3>
                          <span className="text-primary font-bold">${similarCar.price}/day</span>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-primary">${car.price}</span>
                    <span className="text-muted-foreground">/day</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Shield className="h-4 w-4" />
                    <span>Free cancellation up to 24 hours</span>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="space-y-4">
                  <div>
                    <Label className="mb-2 block">Pickup Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !pickupDate && "text-muted-foreground")} disabled={car.isBooked}>
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {pickupDate ? format(pickupDate, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar mode="single" selected={pickupDate} onSelect={setPickupDate} initialFocus disabled={(date) => date < new Date()} />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <Label className="mb-2 block">Return Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !returnDate && "text-muted-foreground")} disabled={!pickupDate || car.isBooked}>
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {returnDate ? format(returnDate, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar mode="single" selected={returnDate} onSelect={setReturnDate} initialFocus disabled={(date) => pickupDate ? date < pickupDate : date < new Date()} />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* ✅ DYNAMIC PRICE DISPLAY */}
                {pickupDate && returnDate && (
                  <>
                    <Separator className="my-6" />
                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          ${car.price} × {totalDays} day{totalDays > 1 ? 's' : ''}
                        </span>
                        <span>${rentalPrice}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Service fee</span>
                        <span>${serviceFee}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span className="text-primary">${finalTotal}</span>
                      </div>
                    </div>
                  </>
                )}

                <Button className="w-full bg-primary mt-6" size="lg" onClick={handleBooking} disabled={!pickupDate || !returnDate || car.isBooked || isBooking}>
                  {isBooking ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</> : car.isBooked ? "Sold Out" : "Book Now"}
                </Button>
                
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    <span>Free cancellation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    <span>No hidden fees</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}