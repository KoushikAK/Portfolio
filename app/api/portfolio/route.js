import { NextResponse } from 'next/server';
import { getUserPortfolio, saveUserPortfolio } from '@/lib/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const username = searchParams.get('username');

    if (!username) {
      return NextResponse.json(
        { error: "Username query parameter is required" },
        { status: 400 }
      );
    }

    const portfolio = getUserPortfolio(username);
    if (!portfolio) {
      return NextResponse.json(
        { error: "Portfolio not found" },
        { status: 404 }
      );
    }

    // Return everything except password for security
    const { password, ...safePortfolio } = portfolio;
    return NextResponse.json({
      success: true,
      portfolio: safePortfolio
    });
  } catch (error) {
    console.error("Fetch portfolio API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { username, data } = await request.json();

    if (!username || !data) {
      return NextResponse.json(
        { error: "Username and data object are required" },
        { status: 400 }
      );
    }

    const saved = saveUserPortfolio(username, data);
    if (saved) {
      return NextResponse.json({
        success: true,
        message: "Portfolio updated successfully"
      });
    } else {
      return NextResponse.json(
        { error: "Failed to update portfolio" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Save portfolio API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
