import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import Booking from '@/models/Booking'; // ✅ Essential Import
import Car from '@/models/Car';         // ✅ Essential Import

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await connectDB();

    // ⬇️ FIXED POPULATE LOGIC
    // We explicitly pass "model: Booking" and "model: Car" to ensure they load
    const user = await User.findById(id)
      .populate({
        path: 'upcomingBookings',
        model: Booking, // 👈 Explicitly use Booking Model
        populate: { 
          path: 'car',
          model: Car    // 👈 Explicitly use Car Model (Fixes the missing car bug)
        } 
      })
      .populate({
        path: 'pastBookings',
        model: Booking, // 👈 Explicitly use Booking Model
        populate: { 
          path: 'car', 
          model: Car    // 👈 Explicitly use Car Model
        }
      });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error("User Fetch Error:", error);
    return NextResponse.json({ error: "Failed to fetch user data" }, { status: 500 });
  }
}