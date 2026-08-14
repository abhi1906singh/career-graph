import { NextResponse } from "next/server";
import { getDeveloperProfile } from "@/app/lib/queries";

export async function GET(
  request: Request,
  context: {
    params: Promise<{ name: string }>;
  }
) {
  try {
    const { name } = await context.params;

    const developerName = decodeURIComponent(name);

    const developer = await getDeveloperProfile(developerName);

    if (!developer) {
      return NextResponse.json(
        {
          success: false,
          message: "Developer not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: developer,
    });
  } catch (error) {
    console.error("Failed to fetch developer:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch developer",
      },
      { status: 500 }
    );
  }
}