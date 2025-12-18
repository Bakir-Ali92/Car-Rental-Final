"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, DollarSign, Car, Calendar, Loader2, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Analytics() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const fetchAnalytics = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/analytics')
      if (res.ok) {
        const jsonData = await res.json()
        setData(jsonData)
      }
    } catch (error) {
      console.error("Failed to load analytics", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAnalytics()
  }, [])

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!data) return <div>Failed to load data.</div>

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button variant="outline" size="sm" onClick={fetchAnalytics}>
           <RefreshCw className="mr-2 h-4 w-4" /> Refresh Data
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold">${data.revenue.toLocaleString()}</p>
                <div className="flex items-center gap-1 text-sm text-accent mt-1">
                  <TrendingUp className="h-4 w-4" />
                  <span>Lifetime earnings</span>
                </div>
              </div>
              <DollarSign className="h-10 w-10 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold">{data.totalBookings}</p>
                <div className="flex items-center gap-1 text-sm text-accent mt-1">
                  <TrendingUp className="h-4 w-4" />
                  <span>All time</span>
                </div>
              </div>
              <Calendar className="h-10 w-10 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Fleet Utilization</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold">{data.fleetUtilization}%</p>
                <div className="flex items-center gap-1 text-sm text-accent mt-1">
                  <TrendingUp className="h-4 w-4" />
                  <span>Current Usage</span>
                </div>
              </div>
              <Car className="h-10 w-10 text-accent" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Performing Vehicles</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.topVehicles && data.topVehicles.length > 0 ? (
              data.topVehicles.map((vehicle: any) => (
                <div key={vehicle.name} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{vehicle.name}</p>
                    <p className="text-sm text-muted-foreground">{vehicle.bookings} bookings</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-primary">${vehicle.revenue.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">revenue</p>
                  </div>
                </div>
              ))
            ) : (
               <p className="text-center text-muted-foreground py-4">No booking data available yet.</p>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Booking Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Weekday Bookings</span>
                <span className="font-medium">{data.trends.weekdayPct}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: `${data.trends.weekdayPct}%` }} />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Weekend Bookings</span>
                <span className="font-medium">{data.trends.weekendPct}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-accent h-2 rounded-full" style={{ width: `${data.trends.weekendPct}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer Acquisition</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">New Customers (1 booking)</span>
                <span className="text-2xl font-bold">{data.customers.new}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Returning Customers (2+ bookings)</span>
                <span className="text-2xl font-bold">{data.customers.returning}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-accent">
                <TrendingUp className="h-4 w-4" />
                <span>
                   {data.customers.returning + data.customers.new > 0 
                    ? Math.round((data.customers.returning / (data.customers.returning + data.customers.new)) * 100) 
                    : 0}% retention rate
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}