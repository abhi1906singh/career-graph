import { NextResponse } from "next/server";
import { getRelatedSkills } from "@/app/lib/queries";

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

    const skills = await getRelatedSkills(developer);

    return NextResponse.json({
      success: true,
      data: skills,
    });
  } catch (error) {
    console.error("Failed to fetch related skills:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch related skills",
      },
      { status: 500 }
    );
  }
}