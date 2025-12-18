import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Car from '@/models/Car';

export async function GET() {
  try {
    await connectDB();
    
    // Fetch all cars from the database
    const cars = await Car.find().lean();

    return NextResponse.json(cars);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch cars" }, { status: 500 });
  }
}