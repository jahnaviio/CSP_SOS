import { NextResponse } from "next/server";
import { saveRecord, getNearbyServicesSorted } from "@/lib/db";

// POST /api/vehicle-help - Create a vehicle assistance request
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { coordinates, category, message, severity, phone } = body;

    // Validation
    if (!coordinates || !coordinates.lat || !coordinates.lng) {
      return NextResponse.json(
        { success: false, error: "Coordinates are required to dispatch help" },
        { status: 400 }
      );
    }
    if (!category) {
      return NextResponse.json(
        { success: false, error: "Vehicle issue category is required" },
        { status: 400 }
      );
    }

    // Find the nearest mechanics / fuel bunk
    const nearbyHelpers = await getNearbyServicesSorted(
      coordinates.lat,
      coordinates.lng,
      "fuel"
    );

    const primaryHelper = nearbyHelpers[0] || {
      name: "Nexora Emergency Roadside",
      phone: "+91 91100 22200",
      distance: 3.5
    };

    // Calculate dynamic ETA (e.g. 5 mins per km + 3 mins buffer)
    const distanceKm = primaryHelper.distance;
    const etaMin = Math.round(distanceKm * 5 + 3);
    const etaText = `${etaMin} mins`;

    const payload = {
      coordinates,
      category, // e.g. "fuel_shortage", "puncture", "breakdown"
      message: message || `Vehicle assistance needed: ${category}`,
      severity: severity || "high",
      phone: phone || "",
      eta: etaText,
      distanceText: `${distanceKm} km`,
      assignedProvider: primaryHelper.name,
      providerPhone: primaryHelper.phone,
      status: "dispatched"
    };

    const saved = await saveRecord("vehicle_help", payload);

    return NextResponse.json({
      success: true,
      data: saved,
      nearbySupport: nearbyHelpers
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to submit vehicle assistance request" },
      { status: 500 }
    );
  }
}
