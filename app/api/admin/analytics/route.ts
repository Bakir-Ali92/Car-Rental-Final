import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Booking from '@/models/Booking';
import User from '@/models/User';
import Car from '@/models/Car'; // Needed for population

export async function GET() {
  try {
    await connectDB();

    // Fetch all necessary data
    const bookings = await Booking.find({}).populate('car').lean();
    const users = await User.find({}).populate('pastBookings').populate('upcomingBookings').lean();
    const cars = await Car.find({}).lean();

    // --- 1. Top Performing Vehicles ---
    const carStats: Record<string, { name: string; bookings: number; revenue: number }> = {};
    
    bookings.forEach((b: any) => {
      if (!b.car) return;
      const carName = b.car.name;
      
      if (!carStats[carName]) {
        carStats[carName] = { name: carName, bookings: 0, revenue: 0 };
      }
      carStats[carName].bookings += 1;
      carStats[carName].revenue += (b.totalPrice || 0);
    });

    // Sort by revenue and take top 3
    const topVehicles = Object.values(carStats)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 3);


    // --- 2. Booking Trends (Weekday vs Weekend) ---
    let weekdayCount = 0;
    let weekendCount = 0;

    bookings.forEach((b: any) => {
      const day = new Date(b.startDate).getDay();
      // 0 is Sunday, 6 is Saturday
      if (day === 0 || day === 6) {
        weekendCount++;
      } else {
        weekdayCount++;
      }
    });

    const totalDays = weekdayCount + weekendCount || 1; // Avoid divide by zero
    const weekdayPct = Math.round((weekdayCount / totalDays) * 100);
    const weekendPct = Math.round((weekendCount / totalDays) * 100);


    // --- 3. Customer Acquisition ---
    // "Returning" defined as having more than 1 booking total
    let returningCustomers = 0;
    let newCustomers = 0;

    users.forEach((u: any) => {
      const totalBookings = (u.pastBookings?.length || 0) + (u.upcomingBookings?.length || 0);
      if (totalBookings > 1) {
        returningCustomers++;
      } else {
        newCustomers++;
      }
    });


    // --- 4. General Stats (Totals) ---
    const totalRevenue = bookings.reduce((sum, b: any) => sum + (b.totalPrice || 0), 0);
    const totalBookingsCount = bookings.length;

    // Active Fleet Calculation
    const now = new Date();
    const activeBookings = bookings.filter((b: any) => new Date(b.endDate) >= now).length;
    const fleetUtilization = cars.length > 0 ? Math.round((activeBookings / cars.length) * 100) : 0;

    return NextResponse.json({
      revenue: totalRevenue,
      totalBookings: totalBookingsCount,
      fleetUtilization,
      topVehicles,
      trends: { weekdayPct, weekendPct },
      customers: { new: newCustomers, returning: returningCustomers }
    });

  } catch (error) {
    console.error("Analytics API Error:", error);
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}