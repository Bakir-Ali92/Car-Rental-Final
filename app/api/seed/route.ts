import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Car from '@/models/Car';
import { allCars } from '@/lib/car-data'; // Ensure this path matches where your car-data.ts is!

export async function GET() {
  try {
    console.log("🚀 Starting Seed Process...");
    await connectDB();
    console.log("✅ Database Connected");

    if (!allCars || allCars.length === 0) {
      throw new Error("❌ No car data found in car-data.ts");
    }

    // 1. Clear old data to prevent duplicates
    await Car.deleteMany({});
    console.log("🧹 Old data cleared");

    // 2. Insert new data
    await Car.insertMany(allCars);
    console.log("🎉 New data inserted successfully");

    return NextResponse.json({ message: "Database seeded successfully!", count: allCars.length });
  } catch (error: any) {
    console.error("❌ SEED ERROR:", error);
    return NextResponse.json({ 
      error: "Seeding failed", 
      details: error.message 
    }, { status: 500 });
  }
}