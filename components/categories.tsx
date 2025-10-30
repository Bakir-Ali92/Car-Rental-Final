"use client"

import { Card } from "@/components/ui/card"
import { Car } from "lucide-react"

const categories = [
  {
    name: "Sedan",
    icon: Car,
    description: "Comfortable, stylish, and ideal for city and highway driving.",
    startingPrice: 50,
    color: "text-blue-500",
  },
  {
    name: "Hybrid",
    icon: Car,
    description: "Combines fuel and electric power for maximum efficiency and lower emissions.",
    startingPrice: 45,
    color: "text-green-500",
  },
  {
    name: "Hatchback",
    icon: Car,
    description: "Compact yet spacious, perfect for everyday use and easy parking.",
    startingPrice: 39,
    color: "text-orange-500",
  }
]


export function Categories() {
  return (
    <section className="py-16 lg:py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Browse by Category</h2>
          <p className="text-lg text-muted-foreground">Find the perfect vehicle type for your needs</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Card
                key={category.name}
                className="p-6 text-center hover:shadow-lg transition-all cursor-pointer hover:-translate-y-1"
              >
                <Icon className={`h-12 w-12 mx-auto mb-3 ${category.color}`} />
                <h3 className="font-bold mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
                <p className="text-sm font-medium text-primary">From ${category.startingPrice}/day</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}