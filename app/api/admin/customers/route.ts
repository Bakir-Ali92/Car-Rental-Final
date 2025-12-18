import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import Booking from '@/models/Booking'; // Required for population

export async function GET() {
  try {
    await connectDB();

    // Fetch users and populate bookings to calculate totals
    const users = await User.find({})
      .populate('upcomingBookings')
      .populate('pastBookings')
      .lean();

    const formattedUsers = users.map((user: any) => {
      // Combine lists to get total history
      const allBookings = [...(user.upcomingBookings || []), ...(user.pastBookings || [])];
      
      // Calculate Total Spent
      const totalSpent = allBookings.reduce((sum: number, b: any) => sum + (b.totalPrice || 0), 0);

      return {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone || "N/A",
        memberSince: user.memberSince ? new Date(user.memberSince).toLocaleDateString() : "N/A",
        tier: user.loyaltyTier || "Bronze",
        totalBookings: allBookings.length,
        totalSpent: totalSpent,
        rating: 5.0 // Placeholder (we don't store user ratings yet)
      };
    });

    return NextResponse.json(formattedUsers);
  } catch (error) {
    console.error("Customer API Error:", error);
    return NextResponse.json({ error: "Failed to fetch customers" }, { status: 500 });
  }
}