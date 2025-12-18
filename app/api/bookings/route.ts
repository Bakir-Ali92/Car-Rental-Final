import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import Car from '@/models/Car';
import Booking from '@/models/Booking'; // Import the new model

export async function POST(req: Request) {
  try {
    const { userId, carId, startDate, endDate, totalPrice } = await req.json();

    if (!userId || !carId || !startDate || !endDate) {
      return NextResponse.json({ error: "Missing required booking data" }, { status: 400 });
    }

    await connectDB();

    // 1. Create the Booking Document
    const newBooking = await Booking.create({
      user: userId,
      car: carId,
      startDate,
      endDate,
      totalPrice
    });

    // 2. Add Booking ID to User's list
    await User.findByIdAndUpdate(userId, {
      $push: { upcomingBookings: newBooking._id }
    });

    // 3. Mark Car as Booked
    await Car.findByIdAndUpdate(carId, {
      isBooked: true
    });

    return NextResponse.json({ message: "Booking successful!", booking: newBooking });
  } catch (error: any) {
    console.error("Booking Error:", error);
    return NextResponse.json({ error: "Booking failed" }, { status: 500 });
  }
}