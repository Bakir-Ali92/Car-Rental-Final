"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Briefcase, Gauge, Star, Loader2 } from "lucide-react"

// Define the shape of your Car data
interface Car {
  _id: string
  id: number
  name: string
  category: string
  image: string
  price: number
  rating: number
  reviews: number
  seats: number
  transmission: string
  luggage: number
  badge?: string
}

export function FeaturedCars() {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchFeaturedCars() {
      try {
        // 1. Fetch all cars
        const res = await fetch("/api/cars")
        
        if (!res.ok) throw new Error("Failed to connect to API")
        
        const data = await res.json()
        
        // 2. Safety check: Ensure data is an array before filtering
        if (!Array.isArray(data)) {
          throw new Error("Invalid data format received")
        }

        // 3. Filter specifically for the featured IDs
        const featured = data.filter((car: Car) => 
          [2, 3, 7, 10].includes(car.id)
        )
        
        // Fallback: If no featured cars found, just show the first 4
        setCars(featured.length > 0 ? featured : data.slice(0, 4))
        
      } catch (err) {
        console.error("Error loading featured cars:", err)
        setError("Unable to load vehicles at this time.")
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedCars()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error) {
    return <div className="text-center py-20 text-red-500">{error}</div>
  }

  return (
    <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4">Featured Vehicles</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore our handpicked selection of vehicles available for rent
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cars.map((car) => (
          <Link key={car._id} href={`/cars/${car.id}`} className="block h-full">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
              <div className="relative">
                {/* Image with fallback */}
                <div className="aspect-[4/3] w-full relative bg-gray-100">
                    <img 
                    src={car.image || "/placeholder.svg"} 
                    alt={car.name} 
                    className="w-full h-full object-cover" 
                    />
                </div>
                {car.badge && (
                  <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
                    {car.badge}
                  </Badge>
                )}
              </div>

              <CardContent className="p-4 flex-grow">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground capitalize">{car.category}</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{car.rating}</span>
                    <span className="text-sm text-muted-foreground">({car.reviews})</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold mb-3 truncate">{car.name}</h3>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{car.seats}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Gauge className="h-4 w-4" />
                    <span className="capitalize">{car.transmission}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    <span>{car.luggage}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <span className="text-2xl font-bold text-primary">${car.price}</span>
                    <span className="text-sm text-muted-foreground">/day</span>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-4 pt-0">
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Book Now
                </Button>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>

      <div className="text-center mt-12">
        <Button variant="outline" size="lg" asChild>
          <Link href="/cars">View All Vehicles</Link>
        </Button>
      </div>
    </section>
  )
}