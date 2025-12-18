import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import Booking from '@/models/Booking'; // Import
import Car from '@/models/Car'; // Import

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await connectDB();

    // Deep Population: User -> Booking -> Car
    const user = await User.findById(id)
      .populate({
        path: 'upcomingBookings',
        populate: { path: 'car' } // Get the car details inside the booking
      })
      .populate({
        path: 'pastBookings',
        populate: { path: 'car' }
      });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch user data" }, { status: 500 });
  }
}