import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Booking from '@/models/Booking';
import User from '@/models/User'; // Required for population
import Car from '@/models/Car';   // Required for population

export async function GET() {
  try {
    await connectDB();

    // Fetch bookings sorted by newest first
    const bookings = await Booking.find({})
      .populate('user', 'name') // Get only user name
      .populate('car', 'name')  // Get only car name
      .sort({ createdAt: -1 })
      .lean();

    const formattedBookings = bookings.map((booking: any) => ({
      id: booking._id,
      customer: booking.user?.name || "Unknown User",
      car: booking.car?.name || "Unknown Car",
      pickup: new Date(booking.startDate).toLocaleDateString() + ' ' + new Date(booking.startDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      dropoff: new Date(booking.endDate).toLocaleDateString() + ' ' + new Date(booking.endDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      location: "Main Hub", // Placeholder as we don't store location per booking yet
      status: booking.status || "Confirmed",
      total: booking.totalPrice || 0,
    }));

    return NextResponse.json(formattedBookings);
  } catch (error) {
    console.error("Admin Bookings API Error:", error);
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 });
  }
}