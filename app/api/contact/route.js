import { NextResponse } from 'next/server';
import { logContactMessage } from '@/lib/db';

export async function POST(request) {
  try {
    const { username, name, email, message } = await request.json();

    if (!username || !name || !email || !message) {
      return NextResponse.json(
        { error: "Username, name, email, and message are required" },
        { status: 400 }
      );
    }

    const saved = logContactMessage(username, { name, email, message });
    if (saved) {
      return NextResponse.json({
        success: true,
        message: "Message delivered successfully"
      });
    } else {
      return NextResponse.json(
        { error: "User inbox not found" },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error("Contact Message API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
