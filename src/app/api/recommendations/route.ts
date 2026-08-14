import { NextResponse } from "next/server";
import { getRecommendedRoles } from "@/app/lib/queries";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const developer = searchParams.get("developer");

    if (!developer) {
      return NextResponse.json(
        {
          success: false,
          message: "Developer parameter is required",
        },
        { status: 400 }
      );
    }

    const roles = await getRecommendedRoles(developer);

    return NextResponse.json({
      success: true,
      data: roles,
    });
  } catch (error) {
    console.error("Failed to fetch recommendations:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch recommendations",
      },
      { status: 500 }
    );
  }
}