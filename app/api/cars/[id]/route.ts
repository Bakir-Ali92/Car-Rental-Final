import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Car from '@/models/Car';
import Booking from '@/models/Booking';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await connectDB();

    let car = await Car.findOne({ id: parseInt(id) });
    if (!car) car = await Car.findById(id);

    if (!car) return NextResponse.json({ error: "Car not found" }, { status: 404 });

    // Fetch bookings so API users also see blocked dates
    const bookings = await Booking.find({
      car: car._id,
      endDate: { $gte: new Date() },
      status: { $ne: 'cancelled' }
    }).select('startDate endDate -_id');

    return NextResponse.json({
      ...car.toObject(),
      existingBookings: bookings 
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch car data" }, { status: 500 });
  }
}