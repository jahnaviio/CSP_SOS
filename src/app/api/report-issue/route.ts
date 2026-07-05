import { NextResponse } from "next/server";
import { saveRecord, getRecords } from "@/lib/db";

// GET /api/report-issue - Fetch all civic reports
export async function GET() {
  try {
    const issues = await getRecords("civic_reports");
    return NextResponse.json({ success: true, data: issues });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch issues" },
      { status: 500 }
    );
  }
}

// POST /api/report-issue - File a new civic complaint
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { coordinates, category, description, imageUrl, emailFallback } = body;

    // Validation
    if (!coordinates || !coordinates.lat || !coordinates.lng) {
      return NextResponse.json(
        { success: false, error: "Coordinates are required to report a civic issue" },
        { status: 400 }
      );
    }
    if (!category || !description) {
      return NextResponse.json(
        { success: false, error: "Category and description are required fields" },
        { status: 400 }
      );
    }

    const timestamp = new Date().toISOString();
    const dateString = new Date().toLocaleString();
    const localId = Math.random().toString(36).substring(2, 9).toUpperCase();

    // Auto-generate structured complaint format
    const complaintFormat = `======================================
  NEXORA CIVIC COMPLAINT SUBMISSION
======================================
COMPLAINT ID  : NEX-${localId}
CATEGORY      : ${category.toUpperCase()}
SUBMITTED ON  : ${dateString}
COORDINATES   : Latitude: ${coordinates.lat}, Longitude: ${coordinates.lng}
STATUS        : ASSIGNED (MUNICIPAL ACTION PENDING)

DESCRIPTION:
"${description}"

--------------------------------------
This complaint has been generated automatically via Nexora CivicLink.
Tagline: "Where urgency meets action."
======================================`;

    const payload = {
      coordinates,
      category, // "road_damage", "garbage_issue", "dead_animal", "street_light", etc.
      description,
      imageUrl: imageUrl || "/placeholder-image.jpg",
      timestamp,
      status: "submitted",
      emailFallback: emailFallback || "municipal-support@nexora.gov",
      complaintFormat
    };

    const saved = await saveRecord("civic_reports", payload);

    return NextResponse.json({
      success: true,
      data: saved
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to file civic report" },
      { status: 500 }
    );
  }
}
