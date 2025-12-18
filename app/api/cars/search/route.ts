import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Car from '@/models/Car';

export async function GET(req: Request) {
  try {
    await connectDB();

    // 1. Get URL parameters
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('query') || '';
    const category = searchParams.get('category') || 'All';

    // 2. Build the MongoDB Query Object
    let dbQuery: any = {};

    // Filter by Name (Case insensitive search)
    if (query) {
      dbQuery.name = { $regex: query, $options: 'i' }; 
    }

    // Filter by Category (Exact match, ignore if "All")
    if (category && category !== 'All') {
      dbQuery.category = category;
    }

    // 3. Fetch filtered cars
    const cars = await Car.find(dbQuery).lean();

    return NextResponse.json(cars);
  } catch (error) {
    console.error("Search Error:", error);
    return NextResponse.json({ error: "Failed to search cars" }, { status: 500 });
  }
}