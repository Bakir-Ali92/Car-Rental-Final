"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Car, Menu, LayoutDashboard, ShieldCheck, X } from "lucide-react"

export function Header() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  
  // State for Mobile Menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  const ADMIN_EMAILS = ["bakir.ali.7967@gmail.com"];

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  // Note: handleLogout is unused in the UI now, but kept here if you need logic later
  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    setUser(null)
    setIsMobileMenuOpen(false) 
    router.push("/")
    router.refresh()
  }

  const isAdmin = user && ADMIN_EMAILS.includes(user.email);
  const dashboardLink = isAdmin ? "/admin" : "/dashboard";
  const dashboardLabel = isAdmin ? "Admin Panel" : "Dashboard";
  const DashboardIcon = isAdmin ? ShieldCheck : LayoutDashboard;

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo: Redirects Admins to Admin Panel, others to Home */}
          <Link href={isAdmin ? "/admin" : "/"} className="flex items-center gap-2 font-bold text-xl">
            <Car className="h-6 w-6 text-primary" />
            <span>AusDrive</span>
          </Link>

          {/* Desktop Nav - HIDDEN IF ADMIN */}
          {!isAdmin && (
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
              <Link href="/cars" className="text-sm font-medium hover:text-primary transition-colors">Browse Cars</Link>
              <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
            </nav>
          )}

          <div className="flex items-center gap-3">
            {/* Desktop User Actions */}
            <div className="hidden md:flex items-center gap-3">
                {user ? (
                <>
                    <Link href={dashboardLink}>
                        <Button variant="default" size="sm" className="gap-2">
                            <DashboardIcon className="h-4 w-4" />
                            <span className="hidden sm:inline">{dashboardLabel}</span>
                        </Button>
                    </Link>
                    {/* Logout Button Removed */}
                </>
                ) : (
                <>
                    <Link href="/login">
                        <Button variant="ghost" size="sm">Log In</Button>
                    </Link>
                    <Link href="/signup">
                        <Button variant="default" size="sm">Sign Up</Button>
                    </Link>
                </>
                )}
            </div>

            {/* Mobile Menu Toggle Button */}
            <Button 
                variant="ghost" 
                size="icon" 
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                  <X className="h-5 w-5" /> 
              ) : (
                  <Menu className="h-5 w-5" /> 
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-background p-4 space-y-4 shadow-lg absolute w-full left-0 top-16 z-50">
            {/* Mobile Nav Links - HIDDEN IF ADMIN */}
            {!isAdmin && (
                <nav className="flex flex-col gap-4">
                    <Link 
                        href="/" 
                        className="text-sm font-medium hover:text-primary transition-colors p-2 rounded-md hover:bg-gray-100"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Home
                    </Link>
                    <Link 
                        href="/cars" 
                        className="text-sm font-medium hover:text-primary transition-colors p-2 rounded-md hover:bg-gray-100"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Browse Cars
                    </Link>
                    <Link 
                        href="/about" 
                        className="text-sm font-medium hover:text-primary transition-colors p-2 rounded-md hover:bg-gray-100"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        About
                    </Link>
                </nav>
            )}

            <div className="border-t pt-4 flex flex-col gap-3">
                {user ? (
                    <>
                        <Link href={dashboardLink} onClick={() => setIsMobileMenuOpen(false)}>
                            <Button variant="default" className="w-full justify-start gap-2">
                                <DashboardIcon className="h-4 w-4" />
                                {dashboardLabel}
                            </Button>
                        </Link>
                        {/* Mobile Logout Button Removed */}
                    </>
                ) : (
                    <>
                        <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                            <Button variant="outline" className="w-full">Log In</Button>
                        </Link>
                        <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                            <Button variant="default" className="w-full">Sign Up</Button>
                        </Link>
                    </>
                )}
            </div>
        </div>
      )}
    </header>
  )
}