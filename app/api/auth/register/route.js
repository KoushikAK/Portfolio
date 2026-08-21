import { NextResponse } from 'next/server';
import { registerUser } from '@/lib/db';

export async function POST(request) {
  try {
    const { username, password, name } = await request.json();
    
    if (!username || !password || !name) {
      return NextResponse.json(
        { error: "Username, password, and name are required" },
        { status: 400 }
      );
    }

    if (username.length < 3) {
      return NextResponse.json(
        { error: "Username must be at least 3 characters long" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long" },
        { status: 400 }
      );
    }

    const result = registerUser(username, password, name);
    
    if (result.success) {
      return NextResponse.json({
        success: true,
        user: { username: username.toLowerCase().trim(), name }
      });
    } else {
      return NextResponse.json(
        { error: result.error },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Registration API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
