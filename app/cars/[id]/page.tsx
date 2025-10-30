import { notFound } from "next/navigation"
import { getCarById, getSimilarCars } from "@/lib/car-data"
import { CarDetailsView } from "@/components/car-details-view"

export default async function CarDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params  //unwrap the Promise

  const carId = Number(id)
  const car = getCarById(carId)

  if (!car) {
    notFound()
  }

  const similarCars = getSimilarCars(car.id, car.category)
  return <CarDetailsView car={car} similarCars={similarCars} />
}
