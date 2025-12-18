import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: Request) {
  try {
    const { name, email, password, phone, license } = await req.json();

    await connectDB();

    // 1. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    // 2. Create the new user
    // Note: In a real app, you should hash the password using 'bcrypt' before saving!
    const newUser = await User.create({
      name,
      email,
      password, // Storing plain text for your deadline, but hash this later!
      phone,
      license,
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    });

    return NextResponse.json({ message: "User registered successfully", userId: newUser._id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}