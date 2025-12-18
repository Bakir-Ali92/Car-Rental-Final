import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    await connectDB();

    // 1. Find the user by email
    // ⚠️ Security Note: In a real app, use bcrypt.compare() here!
    const user = await User.findOne({ email });

    // 2. Check if user exists and password matches
    if (!user || user.password !== password) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    // 3. Return the user data (excluding the password)
    const { password: _, ...userWithoutPassword } = user.toObject();
    
    return NextResponse.json({ 
      message: "Login successful", 
      user: userWithoutPassword 
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}