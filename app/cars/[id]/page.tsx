import { connectDB } from "@/lib/mongodb";
import Car from "@/models/Car";
import Booking from "@/models/Booking"; // ✅ Must import the Booking model
import { CarDetailsView } from "@/components/car-details-view";
import { notFound } from "next/navigation";

export default async function CarPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();

  // 1. Fetch the Car (Try numeric ID first, then ObjectId)
  let carData = await Car.findOne({ id: parseInt(id) }).lean();
  if (!carData) {
    try { carData = await Car.findById(id).lean(); } catch (e) {}
  }
  if (!carData) return notFound();

  // 2. ✅ FETCH ACTIVE BOOKINGS (This was missing!)
  const rawBookings = await Booking.find({
    car: carData._id, 
    endDate: { $gte: new Date() }, // Only future bookings
    status: { $ne: 'cancelled' }
  }).select('startDate endDate -_id').lean();

  // 3. Serialize Data (Convert IDs and Dates to plain strings)
  const existingBookings = rawBookings.map((b: any) => ({
    startDate: b.startDate.toISOString(),
    endDate: b.endDate.toISOString(),
  }));

  const similarCarsData = await Car.find({
    category: carData.category,
    _id: { $ne: carData._id }
  }).limit(3).lean();

  return (
    <CarDetailsView
      car={JSON.parse(JSON.stringify(carData))}
      similarCars={JSON.parse(JSON.stringify(similarCarsData))}
      existingBookings={existingBookings} // ✅ Now passing the actual dates
    />
  );
}