import { NextResponse } from "next/server";
import { getDevelopers } from "@/app/lib/queries";

export async function GET() {
  try {
    const developers = await getDevelopers();

    return NextResponse.json({
      success: true,
      data: developers,
    });
  } catch (error) {
    console.error("Failed to fetch developers:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch developers",
      },
      { status: 500 }
    );
  }
}