import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import Car from "@/models/Car";   // ✅ Essential for populate
import User from "@/models/User"; // ✅ Essential for populate

export async function GET() {
  try {
    await connectDB();

    // Fetch ALL bookings (newest first)
    const bookings = await Booking.find()
      .populate("car", "name image price category") // Get specific car details
      .populate("user", "name email phone")         // Get specific user details
      .sort({ createdAt: -1 }); // Sort by newest

    return NextResponse.json(bookings);
  } catch (error) {
    console.error("Admin Booking Fetch Error:", error);
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 });
  }
}