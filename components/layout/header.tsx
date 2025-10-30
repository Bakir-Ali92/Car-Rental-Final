"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Car, Menu, Settings } from "lucide-react"

export function Header() {
  return (
    <header className="border-b bg-background/95 backdrop-blur 'supports-[backdrop-filter]:bg-background/80' sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 font-bold text-xl">
            <Car className="h-6 w-6 text-primary" />
            <span>AusDrive</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
           <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
            Home
          </Link>
            <Link href="/cars" className="text-sm font-medium hover:text-primary transition-colors">
              Browse Cars
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
              About
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="gap-2">
                <span className="hidden sm:inline">Dashboard</span>
              </Button>
            </Link>
            <Link href="/admin">
              <Button variant="ghost" size="icon" title="Admin Panel">
                <Settings className="h-5 w-5" />
              </Button>
            </Link>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
