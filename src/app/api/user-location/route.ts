import { NextResponse } from "next/server";
import { saveRecord, getRecords } from "@/lib/db";

// GET /api/user-location - Get recent user coordinates (for distress beacon tracking)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    const query: any = {};
    if (userId) {
      query.userId = userId;
    }

    const locations = await getRecords("user_locations", query);

    // Sort by timestamp desc to get recent track
    const sorted = locations.sort((a, b) => {
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });

    return NextResponse.json({ success: true, data: sorted });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch location history" },
      { status: 500 }
    );
  }
}

// POST /api/user-location - Update live location beacon
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { coordinates, userId } = body;

    if (!coordinates || !coordinates.lat || !coordinates.lng) {
      return NextResponse.json(
        { success: false, error: "Coordinates are required to update location" },
        { status: 400 }
      );
    }

    const payload = {
      coordinates,
      userId: userId || "anonymous-user",
      timestamp: new Date().toISOString(),
      isActive: true
    };

    const saved = await saveRecord("user_locations", payload);
    return NextResponse.json({ success: true, data: saved }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update location history" },
      { status: 500 }
    );
  }
}
