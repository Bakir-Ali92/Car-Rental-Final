import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Car from '@/models/Car';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    // Find the specific car by its custom 'id' (number) or MongoDB '_id'
    // Assuming your URLs use the numeric id (e.g., /cars/5)
    const car = await Car.findOne({ id: params.id });

    if (!car) {
      return NextResponse.json({ error: "Car not found" }, { status: 404 });
    }

    return NextResponse.json(car);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch car" }, { status: 500 });
  }
}