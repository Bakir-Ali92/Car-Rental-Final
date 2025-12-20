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
import { format, differenceInCalendarDays, areIntervalsOverlapping, startOfDay, endOfDay } from "date-fns" 
import { cn } from "@/lib/utils"

export interface CarDetailsViewProps {
  car: any
  similarCars: any[]
  existingBookings?: { startDate: string; endDate: string }[] 
}

export function CarDetailsView({ car, similarCars, existingBookings = [] }: CarDetailsViewProps) {
  const router = useRouter()
  
  const [pickupDate, setPickupDate] = useState<Date>()
  const [returnDate, setReturnDate] = useState<Date>()
  const [isBooking, setIsBooking] = useState(false)

  // 1. ✅ FIX: Normalize dates to cover the FULL DAY (00:00 to 23:59)
  // This ensures the Calendar grays out the entire start and end days
  const disabledDates = existingBookings.map(booking => {
    const start = new Date(booking.startDate);
    const end = new Date(booking.endDate);

    // Force start date to the very beginning of the day
    start.setHours(0, 0, 0, 0);
    
    // Force end date to the very end of the day
    end.setHours(23, 59, 59, 999);

    return { from: start, to: end };
  })

  // 2. Check overlap for the selected range (Pickup -> Return)
  const checkOverlap = (start: Date, end: Date) => {
    return disabledDates.some(interval => 
      areIntervalsOverlapping(
        { start, end },
        { start: interval.from, end: interval.to }
      )
    )
  }

  // Calculate Price
  let totalDays = 0
  if (pickupDate && returnDate) {
    const diff = differenceInCalendarDays(returnDate, pickupDate)
    totalDays = diff === 0 ? 1 : diff
  }

  const rentalPrice = totalDays * (car ? car.price : 0)
  const serviceFee = 25
  const finalTotal = rentalPrice + serviceFee

  const handleBooking = async () => {
    const userJson = localStorage.getItem("currentUser")
    if (!userJson) {
      alert("Please log in to book a car!")
      router.push("/login")
      return
    }

    if (!pickupDate || !returnDate) return

    if (checkOverlap(pickupDate, returnDate)) {
      alert("Selected dates overlap with an existing booking. Please choose other dates.")
      return
    }

    const user = JSON.parse(userJson)
    setIsBooking(true)

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user._id, 
          carId: car._id,   
          startDate: pickupDate,
          endDate: returnDate,
          totalPrice: finalTotal
        })
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || "Booking failed")

      alert("Booking Successful! You can view it in your Dashboard.")
      router.push("/dashboard")
      
    } catch (error: any) {
      console.error("Booking Error:", error)
      alert(error.message)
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
          {/* LEFT SIDE: Car Images & Info */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="overflow-hidden">
              <div className="relative" suppressHydrationWarning={true}>
                <img src={car.image || "/placeholder.svg"} alt={car.name} className="w-full h-96 object-cover" />
                {car.badge && (
                  <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground text-base px-4 py-2">
                    {car.badge}
                  </Badge>
                )}
              </div>

              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold">{car.name}</h1>
                    <Badge variant="outline" className="mt-2">{car.category}</Badge>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-xl font-bold">
                        {car.customerReviews?.length > 0 
                            ? (car.customerReviews.reduce((sum:number, r:any) => sum + r.rating, 0) / car.customerReviews.length).toFixed(1)
                            : "New"}
                    </span>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{car.description}</p>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT SIDE: Booking Widget */}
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
                  {/* PICKUP DATE */}
                  <div>
                    <Label className="mb-2 block">Pickup Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !pickupDate && "text-muted-foreground")}>
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {pickupDate ? format(pickupDate, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar 
                            mode="single" 
                            selected={pickupDate} 
                            onSelect={(date) => {
                                setPickupDate(date)
                                setReturnDate(undefined) 
                            }} 
                            initialFocus 
                            disabled={[
                                { before: new Date() },
                                ...disabledDates // ✅ This now uses the 00:00 - 23:59 fixed dates
                            ]}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* RETURN DATE */}
                  <div>
                    <Label className="mb-2 block">Return Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !returnDate && "text-muted-foreground")} disabled={!pickupDate}>
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {returnDate ? format(returnDate, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar 
                            mode="single" 
                            selected={returnDate} 
                            onSelect={(date) => {
                                if (pickupDate && date && checkOverlap(pickupDate, date)) {
                                    alert("You cannot select a range that includes booked dates.");
                                    return;
                                }
                                setReturnDate(date);
                            }} 
                            initialFocus 
                            disabled={[
                                { before: pickupDate || new Date() },
                                ...disabledDates
                            ]}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* PRICE CALCULATION */}
                {pickupDate && returnDate && !checkOverlap(pickupDate, returnDate) && (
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

                <Button 
                    className="w-full bg-primary mt-6" 
                    size="lg" 
                    onClick={handleBooking} 
                    disabled={!pickupDate || !returnDate || isBooking}
                >
                  {isBooking ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</> : "Book Now"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}