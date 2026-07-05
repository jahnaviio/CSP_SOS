import { NextResponse } from "next/server";
import { saveRecord, getRecords } from "@/lib/db";

// GET /api/alerts - Retrieve extreme weather, safety, and road block alerts
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    const query: any = {};
    if (category) {
      query.category = category;
    }

    const alerts = await getRecords("alerts", query);

    // Sort by timestamp desc (most recent first)
    const sorted = alerts.sort((a, b) => {
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });

    return NextResponse.json({ success: true, data: sorted });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch alerts feed" },
      { status: 500 }
    );
  }
}

// POST /api/alerts - Dispatcher post for a new alert (weather / security)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, message, category, severity, coordinates, isGlobal } = body;

    if (!title || !message || !category) {
      return NextResponse.json(
        { success: false, error: "Title, message, and category are required" },
        { status: 400 }
      );
    }

    const payload = {
      title,
      message,
      category, // "weather", "safety", "navigation"
      severity: severity || "low", // "low", "medium", "high", "critical"
      coordinates: coordinates || { lat: 17.3850, lng: 78.4867 },
      isGlobal: isGlobal !== undefined ? isGlobal : true,
      timestamp: new Date().toISOString()
    };

    const saved = await saveRecord("alerts", payload);
    return NextResponse.json({ success: true, data: saved }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to publish alert" },
      { status: 500 }
    );
  }
}
