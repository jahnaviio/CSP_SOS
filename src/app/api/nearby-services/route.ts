import { NextResponse } from "next/server";
import { getNearbyServicesSorted } from "@/lib/db";

// GET /api/nearby-services - Query nearby facilities sorted by proximity
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const latStr = searchParams.get("lat");
    const lngStr = searchParams.get("lng");
    const category = searchParams.get("category") || "all";

    // Set default coordinates to center (Hyderabad) if parameters are missing
    const lat = latStr ? parseFloat(latStr) : 17.3850;
    const lng = lngStr ? parseFloat(lngStr) : 78.4867;

    if (isNaN(lat) || isNaN(lng)) {
      return NextResponse.json(
        { success: false, error: "Invalid coordinates format" },
        { status: 400 }
      );
    }

    const sortedServices = await getNearbyServicesSorted(lat, lng, category);

    return NextResponse.json({
      success: true,
      coordinates: { lat, lng },
      category,
      resultsCount: sortedServices.length,
      data: sortedServices
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch nearby services" },
      { status: 500 }
    );
  }
}
