import { NextResponse } from "next/server";
import { verifyDatabaseConnection } from "@/app/lib/db";

export async function GET() {
  try {
    const connected = await verifyDatabaseConnection();

    return NextResponse.json({
      success: connected,
      message: "CognoDB connection successful",
    });
  } catch (error) {
    console.error("CognoDB connection error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to connect to CognoDB",
      },
      { status: 500 }
    );
  }
}