import { NextResponse } from "next/server";
import { driver } from "@/app/lib/db";

export async function GET() {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (d:Developer {name: $developer})
            -[:HAS_SKILL]->(s:Skill)
            -[:RELATED_TO*1..2]->(related:Skill)
      RETURN DISTINCT related.name AS skill
      ORDER BY skill
      `,
      {
        developer: "Aarav Sharma",
      }
    );

    const skills = result.records.map((record) => record.get("skill"));

    return NextResponse.json({
      success: true,
      developer: "Aarav Sharma",
      relatedSkills: skills,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to execute graph traversal",
      },
      { status: 500 }
    );
  } finally {
    await session.close();
  }
}