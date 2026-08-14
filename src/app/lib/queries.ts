import { driver } from "./db";

export async function getDevelopers() {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (d:Developer)
      RETURN d.name AS name, d.experience AS experience
      ORDER BY d.name
    `);

    return result.records.map((record) => ({
      name: record.get("name"),
      experience: Number(record.get("experience")),
    }));
  } finally {
    await session.close();
  }
}

export async function getSkills() {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (s:Skill)
      RETURN s.name AS name
      ORDER BY s.name
    `);

    return result.records.map((record) => ({
      name: record.get("name"),
    }));
  } finally {
    await session.close();
  }
}

export async function getDeveloperProfile(developerName: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (d:Developer {name: $developerName})

      OPTIONAL MATCH (d)-[:HAS_SKILL]->(s:Skill)

      OPTIONAL MATCH (d)-[:WORKED_ON]->(p:Project)

      RETURN
        d.name AS name,
        d.experience AS experience,
        collect(DISTINCT s.name) AS skills,
        collect(
          DISTINCT {
            name: p.name,
            description: p.description
          }
        ) AS projects
      `,
      {
        developerName,
      }
    );

    if (result.records.length === 0) {
      return null;
    }

    const record = result.records[0];

    return {
      name: record.get("name"),
      experience: Number(record.get("experience")),
      skills: record.get("skills"),
      projects: record
        .get("projects")
        .filter((project: { name: string | null }) => project.name !== null),
    };
  } finally {
    await session.close();
  }
}

export async function getRecommendedRoles(developerName: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (d:Developer {name: $developerName})
            -[:HAS_SKILL]->(s:Skill)

      MATCH (role:JobRole)-[:REQUIRES]->(s)

      WITH role, count(DISTINCT s) AS matchedSkills

      RETURN
        role.name AS role,
        matchedSkills

      ORDER BY matchedSkills DESC, role
      `,
      {
        developerName,
      }
    );

    return result.records.map((record) => ({
      role: record.get("role"),
      matchedSkills: Number(record.get("matchedSkills")),
    }));
  } finally {
    await session.close();
  }
}

export async function getRelatedSkills(developerName: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (d:Developer {name: $developerName})
            -[:HAS_SKILL]->(s:Skill)
            -[:RELATED_TO*1..2]->(related:Skill)

      RETURN DISTINCT related.name AS skill
      ORDER BY skill
      `,
      {
        developerName,
      }
    );

    return result.records.map((record) => record.get("skill"));
  } finally {
    await session.close();
  }
}

export async function findTechnologyPath(
  from: string,
  to: string
) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH p = shortestPath(
        (a {name: $from})
        -[:RELATED_TO*]-
        (b {name: $to})
      )

      RETURN [node IN nodes(p) | node.name] AS path
      `,
      {
        from,
        to,
      }
    );

    if (result.records.length === 0) {
      return null;
    }

    return result.records[0].get("path");
  } finally {
    await session.close();
  }
}