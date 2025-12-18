import { notFound } from "next/navigation"
import { connectDB } from "@/lib/mongodb" // 1. Import DB connection
import Car from "@/models/Car" // 2. Import Car Model
import { CarDetailsView } from "@/components/car-details-view"

export default async function CarDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params // Unwrap the Promise (Next.js 15+)
  const carId = Number(id)

  // 3. Connect to Database
  await connectDB()

  // 4. Fetch the specific car
  // We use .lean() to convert Mongoose Object -> Plain JS Object
  const carData = await Car.findOne({ id: carId }).lean()

  if (!carData) {
    notFound()
  }

  // 5. Fetch similar cars (same category, excluding current car)
  const similarCarsData = await Car.find({
    category: carData.category,
    id: { $ne: carId }, // $ne means "Not Equal" to current ID
  })
    .limit(3)
    .lean()

  // 6. Serialize Data (Fix for "Only plain objects can be passed...")
  // We must convert the weird MongoDB '_id' and dates to simple strings
  const car = JSON.parse(JSON.stringify(carData))
  const similarCars = JSON.parse(JSON.stringify(similarCarsData))

  return <CarDetailsView car={car} similarCars={similarCars} />
}