import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import Booking from '@/models/Booking'; 

export async function POST(req: Request) {
  try {
    const { userId, carId, startDate, endDate, totalPrice } = await req.json();

    if (!userId || !carId || !startDate || !endDate) {
      return NextResponse.json({ error: "Missing required booking data" }, { status: 400 });
    }

    await connectDB();

    const start = new Date(startDate);
    const end = new Date(endDate);

    // ✅ 1. SECURITY CHECK: Ensure dates don't overlap with existing bookings
    const hasConflict = await Booking.findOne({
      car: carId,
      status: { $ne: 'cancelled' }, 
      $or: [
        { startDate: { $lt: end }, endDate: { $gt: start } }
      ]
    });

    if (hasConflict) {
      return NextResponse.json({ error: "This car is already booked for these dates." }, { status: 409 });
    }

    // 2. Create the Booking
    const newBooking = await Booking.create({
      user: userId,
      car: carId,
      startDate: start,
      endDate: end,
      totalPrice
    });

    // 3. Add to User History
    await User.findByIdAndUpdate(userId, {
      $push: { upcomingBookings: newBooking._id }
    });

    // ❌ DELETED: The code that marked the car as "isBooked: true"
    // We do NOT want to lock the car globally.

    return NextResponse.json({ message: "Booking successful!", booking: newBooking });
  } catch (error: any) {
    console.error("Booking Error:", error);
    return NextResponse.json({ error: "Booking failed" }, { status: 500 });
  }
}