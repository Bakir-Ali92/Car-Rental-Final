import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Booking from '@/models/Booking';
import Car from '@/models/Car';
import User from '@/models/User';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await connectDB();

    // 1. Find the booking to get details before deleting
    const booking = await Booking.findById(id);

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    // 2. Free up the Car (Make it available for others)
    if (booking.car) {
      await Car.findByIdAndUpdate(booking.car, { isBooked: false });
    }

    // 3. Remove Booking from User's Dashboard (upcoming & past lists)
    if (booking.user) {
      await User.findByIdAndUpdate(booking.user, {
        $pull: { 
          upcomingBookings: booking._id,
          pastBookings: booking._id 
        }
      });
    }

    // 4. DELETE the Booking Document
    // This removes it from the Admin List AND subtracts it from Revenue calculations automatically
    await Booking.findByIdAndDelete(id);

    return NextResponse.json({ message: "Booking cancelled and removed successfully" });
  } catch (error) {
    console.error("Cancel Error:", error);
    return NextResponse.json({ error: "Failed to cancel booking" }, { status: 500 });
  }
}