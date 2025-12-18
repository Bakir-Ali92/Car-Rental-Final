import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Booking from '@/models/Booking';
import Car from '@/models/Car';
import User from '@/models/User';

export async function GET() {
  try {
    await connectDB();

    // 1. Fetch all required data in parallel for speed
    const [bookings, cars, users] = await Promise.all([
      Booking.find({}),
      Car.find({}),
      User.find({})
    ]);

    // 2. Calculate Total Revenue
    // Sum up the 'totalPrice' of all bookings
    const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.totalPrice || 0), 0);

    // 3. Calculate Active Bookings
    // Count bookings where the endDate is in the future
    const now = new Date();
    const activeBookings = bookings.filter(b => new Date(b.endDate) >= now).length;

    // 4. Calculate Fleet Utilization
    // (Active Bookings / Total Cars) * 100
    const totalCars = cars.length;
    const utilization = totalCars > 0 
      ? Math.round((activeBookings / totalCars) * 100) 
      : 0;

    // 5. Total Customers (Replacing "Maintenance" which we don't track yet)
    const totalCustomers = users.length;

    return NextResponse.json({
      revenue: totalRevenue,
      activeBookings,
      utilization,
      totalCustomers,
      totalCars // Useful extra stat
    });

  } catch (error) {
    console.error("Stats Error:", error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}