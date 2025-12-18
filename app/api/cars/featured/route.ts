import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Car from '@/models/Car';

export async function GET() {
  try {
    await connectDB();

    // Fetch 3 cars to display as "Featured"
    // You can change the logic here (e.g., find({ isFeatured: true }))
    const featuredCars = await Car.find().limit(3).lean();

    return NextResponse.json(featuredCars);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch featured cars" }, { status: 500 });
  }
}