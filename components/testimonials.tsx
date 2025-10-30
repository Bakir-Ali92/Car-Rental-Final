"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { homePageReviews } from "@/lib/car-data"

const testimonials = homePageReviews

export function Testimonials() {
  return (
    <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4">What Our Customers Say</h2>
        <p className="text-lg text-muted-foreground">Don't just take our word for it</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
              {/* Car Info */}
              <div className="mb-3">
                <h4 className="font-bold text-lg">{testimonial.carName}</h4>
                {testimonial.carImage && (
                  <img
                    src={testimonial.carImage}
                    alt={testimonial.carName}
                    className="w-full h-40 object-cover rounded-lg mt-2"
                  />
                )}
              </div>

              {/* Reviewer Info */}
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-semibold">{testimonial.name}</h5>
                <div className="flex items-center gap-1">
                  {testimonial.rating ? (
                    Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))
                  ) : (
                    <span className="text-sm text-muted-foreground">No rating</span>
                  )}
                </div>
              </div>

              {/* Review Text */}
              <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
