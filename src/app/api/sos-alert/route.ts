import { NextResponse } from "next/server";
import { saveRecord, getRecords } from "@/lib/db";

// GET /api/sos-alert - Fetch all active SOS incidents
export async function GET() {
  try {
    const alerts = await getRecords("sos_alerts");
    return NextResponse.json({ success: true, data: alerts });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch SOS alerts" },
      { status: 500 }
    )
  }
}

// POST /api/sos-alert - Register a new emergency trigger
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { coordinates, category, message, severity, phoneFallback } = body;

    // Validation
    if (!coordinates || !coordinates.lat || !coordinates.lng) {
      return NextResponse.json(
        { success: false, error: "Coordinates (lat and lng) are required" },
        { status: 400 }
      );
    }
    if (!category) {
      return NextResponse.json(
        { success: false, error: "Category is required" },
        { status: 400 }
      );
    }

    const payload = {
      coordinates,
      category,
      message: message || `Emergency triggered: ${category}`,
      severity: severity || "critical",
      phoneFallback: phoneFallback || "",
      status: "active"
    };

    const saved = await saveRecord("sos_alerts", payload);
    return NextResponse.json({ success: true, data: saved }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to trigger SOS alert" },
      { status: 500 }
    );
  }
}
