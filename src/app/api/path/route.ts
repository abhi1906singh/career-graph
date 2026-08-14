import { NextResponse } from "next/server";
import { findTechnologyPath } from "@/app/lib/queries";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const from = searchParams.get("from");
    const to = searchParams.get("to");

    if (!from || !to) {
      return NextResponse.json(
        {
          success: false,
          message: "Both from and to parameters are required",
        },
        { status: 400 }
      );
    }

    const path = await findTechnologyPath(from, to);

    if (!path) {
      return NextResponse.json({
        success: true,
        data: null,
        message: "No path found",
      });
    }

    return NextResponse.json({
      success: true,
      data: path,
    });
  } catch (error) {
    console.error("Failed to find technology path:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to find technology path",
      },
      { status: 500 }
    );
  }
}