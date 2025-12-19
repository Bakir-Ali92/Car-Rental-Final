"use client"

import { useEffect, useState } from "react"
// Note: We don't even need useRouter anymore for the hard reload
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { FleetManagement } from "@/components/admin/fleet-management"
import { BookingManagement } from "@/components/admin/booking-management"
import { Analytics } from "@/components/admin/analytics"
import { CustomerManagement } from "@/components/admin/customer-management"
import { Calendar, DollarSign, TrendingUp, Users, Loader2, LogOut } from "lucide-react"

export function AdminDashboard() {
  const [stats, setStats] = useState({
    revenue: 0,
    activeBookings: 0,
    utilization: 0,
    totalCustomers: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/admin/stats')
        if (res.ok) {
          const data = await res.json()
          setStats(data)
        }
      } catch (error) {
        console.error("Failed to load admin stats")
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  // ✅ FIXED LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    window.location.href = "/" // Forces a full page reload so the Header updates
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center gap-2">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
        <span>Loading Business Data...</span>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section with Logout Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Real-time overview of your rental business</p>
        </div>
        
        <Button 
            variant="outline" 
            className="text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20 gap-2"
            onClick={handleLogout}
        >
            <LogOut className="h-4 w-4" />
            Log Out
        </Button>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        {/* Card 1: Total Revenue */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                <p className="text-3xl font-bold">
                  ${stats.revenue.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Lifetime earnings</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Active Bookings */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Bookings</p>
                <p className="text-3xl font-bold">{stats.activeBookings}</p>
                <p className="text-xs text-muted-foreground mt-1">Currently on the road</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Card 3: Fleet Utilization */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Fleet Utilization</p>
                <p className="text-3xl font-bold">{stats.utilization}%</p>
                <p className="text-xs text-muted-foreground mt-1">Of total fleet rented</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Card 4: Total Customers */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Customers</p>
                <p className="text-3xl font-bold">{stats.totalCustomers}</p>
                <p className="text-xs text-muted-foreground mt-1">Registered users</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                <Users className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Management Tabs */}
      <Tabs defaultValue="fleet" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 h-auto">
          <TabsTrigger value="fleet">Fleet</TabsTrigger>
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="fleet" className="mt-6">
          <FleetManagement />
        </TabsContent>

        <TabsContent value="bookings" className="mt-6">
          <BookingManagement />
        </TabsContent>

        <TabsContent value="customers" className="mt-6">
          <CustomerManagement />
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <Analytics />
        </TabsContent>
      </Tabs>
    </div>
  )
}