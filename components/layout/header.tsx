"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Car, Menu, LayoutDashboard, LogOut, ShieldCheck } from "lucide-react"

export function Header() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  
  // 1. Define Admins
  const ADMIN_EMAILS = ["bakir.ali.7967@gmail.com"];

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  // 2. Logout Function
  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    setUser(null)
    router.push("/")
    router.refresh()
  }

  // 3. Determine Role
  const isAdmin = user && ADMIN_EMAILS.includes(user.email);

  // 4. Dynamic Dashboard Link & Label
  const dashboardLink = isAdmin ? "/admin" : "/dashboard";
  const dashboardLabel = isAdmin ? "Admin Panel" : "Dashboard";
  const DashboardIcon = isAdmin ? ShieldCheck : LayoutDashboard; // Different icon for Admin

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Car className="h-6 w-6 text-primary" />
            <span>AusDrive</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
            <Link href="/cars" className="text-sm font-medium hover:text-primary transition-colors">Browse Cars</Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              // ✅ LOGGED IN VIEW
              <>
                {/* Dynamic Button: Changes based on Role */}
                <Link href={dashboardLink}>
                  <Button variant="default" size="sm" className="gap-2">
                    <DashboardIcon className="h-4 w-4" />
                    <span className="hidden sm:inline">{dashboardLabel}</span>
                  </Button>
                </Link>

                {/* Logout Button */}
                <Button variant="ghost" size="icon" onClick={handleLogout} title="Log Out">
                  <LogOut className="h-5 w-5 text-gray-500" />
                </Button>
              </>
            ) : (
              // ❌ GUEST VIEW
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">Log In</Button>
                </Link>
                <Link href="/signup">
                  <Button variant="default" size="sm">Sign Up</Button>
                </Link>
              </>
            )}

            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}