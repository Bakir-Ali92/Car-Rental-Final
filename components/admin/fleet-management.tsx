"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Edit, Trash2, Wrench, Loader2, RefreshCw } from "lucide-react"

export function FleetManagement() {
  const [cars, setCars] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  // 1. Fetch Cars from Database
  const fetchCars = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/cars')
      if (res.ok) {
        const data = await res.json()
        setCars(data)
      }
    } catch (error) {
      console.error("Failed to fetch fleet", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCars()
  }, [])

  // 2. Filter Logic
  const filteredCars = cars.filter(car => 
    car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (isBooked: boolean) => {
    return isBooked 
      ? "bg-primary text-primary-foreground" // Rented
      : "bg-accent text-accent-foreground"   // Available
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Fleet Management</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={fetchCars} title="Refresh List">
               <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </Button>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Add Vehicle
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <Input
            placeholder="Search by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading && cars.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
             <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
             Loading Fleet...
          </div>
        ) : (
          <div className="space-y-4">
            {filteredCars.map((vehicle) => (
              <Card key={vehicle._id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-4">
                       {/* Car Image Thumbnail */}
                       <div className="h-16 w-24 bg-gray-100 rounded-md overflow-hidden">
                          <img 
                            src={vehicle.image || "/placeholder.svg"} 
                            alt={vehicle.name}
                            className="h-full w-full object-cover"
                          />
                       </div>
                       <div>
                        <h3 className="text-lg font-bold mb-1">{vehicle.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {vehicle.category} • {vehicle.transmission}
                        </p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(vehicle.isBooked)}>
                      {vehicle.isBooked ? "Rented" : "Available"}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Mileage</p>
                      {/* Placeholder data since we don't store mileage yet */}
                      <p className="font-medium">{vehicle.mileage || "15,000"} km</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">License Plate</p>
                      <p className="font-medium">{vehicle.plate || "ABC-123"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Features</p>
                      <p className="font-medium truncate">{vehicle.features?.[0] || "Standard"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Daily Rate</p>
                      <p className="font-medium">${vehicle.price}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      <Wrench className="mr-2 h-4 w-4" />
                      Service
                    </Button>
                    <Button variant="outline" size="sm" className="text-destructive hover:bg-red-50 hover:text-red-600 border-red-200">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Remove
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {!loading && filteredCars.length === 0 && (
                <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                    No vehicles found matching your search.
                </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}