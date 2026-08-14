import { driver } from "../lib/db";

async function seed() {
  const session = driver.session();

  try {
    console.log("🌱 Starting CareerGraph seed...");

    // Clean existing database
    await session.run(`
      MATCH (n)
      DETACH DELETE n
    `);

    // --------------------------------------------------
    // Developers
    // --------------------------------------------------

    const developers = [
      { name: "Aarav Sharma", experience: 4 },
      { name: "Priya Mehta", experience: 5 },
      { name: "Rahul Verma", experience: 3 },
      { name: "Sneha Kapoor", experience: 6 },
      { name: "Arjun Patel", experience: 2 },
    ];

    for (const developer of developers) {
      await session.run(
        `
        CREATE (:Developer {
          name: $name,
          experience: $experience
        })
        `,
        developer
      );
    }

    // --------------------------------------------------
    // Skills
    // --------------------------------------------------

    const skills = [
      "JavaScript",
      "TypeScript",
      "React",
      "Vue",
      "Node.js",
      "GraphQL",
      "REST API",
      "State Management",
      "UI Development",
      "Backend Development",
      "Database Design",
      "System Design",
    ];

    for (const name of skills) {
      await session.run(
        `
        CREATE (:Skill {name: $name})
        `,
        { name }
      );
    }

    // --------------------------------------------------
    // Technologies
    // --------------------------------------------------

    const technologies = [
      "Next.js",
      "Nuxt.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "Apollo GraphQL",
      "Redux Toolkit",
      "Tailwind CSS",
      "Docker",
      "AWS",
    ];

    for (const name of technologies) {
      await session.run(
        `
        CREATE (:Technology {name: $name})
        `,
        { name }
      );
    }

    // --------------------------------------------------
    // Projects
    // --------------------------------------------------

    const projects = [
      {
        name: "E-Commerce Platform",
        description: "Scalable online shopping platform",
      },
      {
        name: "AI Interview Platform",
        description: "AI-powered interview preparation application",
      },
      {
        name: "Content Management System",
        description: "Role-based content management platform",
      },
      {
        name: "Analytics Dashboard",
        description: "Business analytics and reporting dashboard",
      },
      {
        name: "Real-Time Collaboration App",
        description: "Application supporting real-time collaboration",
      },
      {
        name: "Developer Portfolio",
        description: "Personal developer portfolio platform",
      },
    ];

    for (const project of projects) {
      await session.run(
        `
        CREATE (:Project {
          name: $name,
          description: $description
        })
        `,
        project
      );
    }

    // --------------------------------------------------
    // Job Roles
    // --------------------------------------------------

    const roles = [
      "Frontend Engineer",
      "Full Stack Engineer",
      "Backend Engineer",
      "React Developer",
      "Node.js Developer",
      "UI Engineer",
      "Software Engineer",
    ];

    for (const name of roles) {
      await session.run(
        `
        CREATE (:JobRole {name: $name})
        `,
        { name }
      );
    }

    // --------------------------------------------------
    // Companies
    // --------------------------------------------------

    const companies = [
      "TechNova",
      "CloudWorks",
      "DataSphere",
      "InnovateLabs",
    ];

    for (const name of companies) {
      await session.run(
        `
        CREATE (:Company {name: $name})
        `,
        { name }
      );
    }

    // --------------------------------------------------
    // Developer → Skill
    // --------------------------------------------------

    const developerSkills = [
      ["Aarav Sharma", "JavaScript"],
      ["Aarav Sharma", "TypeScript"],
      ["Aarav Sharma", "React"],
      ["Aarav Sharma", "Node.js"],
      ["Aarav Sharma", "GraphQL"],

      ["Priya Mehta", "JavaScript"],
      ["Priya Mehta", "TypeScript"],
      ["Priya Mehta", "Vue"],
      ["Priya Mehta", "REST API"],
      ["Priya Mehta", "UI Development"],

      ["Rahul Verma", "JavaScript"],
      ["Rahul Verma", "React"],
      ["Rahul Verma", "State Management"],
      ["Rahul Verma", "UI Development"],

      ["Sneha Kapoor", "TypeScript"],
      ["Sneha Kapoor", "Node.js"],
      ["Sneha Kapoor", "GraphQL"],
      ["Sneha Kapoor", "Backend Development"],
      ["Sneha Kapoor", "System Design"],

      ["Arjun Patel", "JavaScript"],
      ["Arjun Patel", "React"],
      ["Arjun Patel", "TypeScript"],
    ];

    for (const [developer, skill] of developerSkills) {
      await session.run(
        `
        MATCH (d:Developer {name: $developer})
        MATCH (s:Skill {name: $skill})
        CREATE (d)-[:HAS_SKILL]->(s)
        `,
        { developer, skill }
      );
    }

    // --------------------------------------------------
    // Developer → Project
    // --------------------------------------------------

    const developerProjects = [
      ["Aarav Sharma", "AI Interview Platform"],
      ["Aarav Sharma", "Real-Time Collaboration App"],
      ["Priya Mehta", "Content Management System"],
      ["Priya Mehta", "Analytics Dashboard"],
      ["Rahul Verma", "E-Commerce Platform"],
      ["Rahul Verma", "Developer Portfolio"],
      ["Sneha Kapoor", "AI Interview Platform"],
      ["Sneha Kapoor", "Analytics Dashboard"],
      ["Arjun Patel", "E-Commerce Platform"],
    ];

    for (const [developer, project] of developerProjects) {
      await session.run(
        `
        MATCH (d:Developer {name: $developer})
        MATCH (p:Project {name: $project})
        CREATE (d)-[:WORKED_ON]->(p)
        `,
        { developer, project }
      );
    }

    // --------------------------------------------------
    // Project → Technology
    // --------------------------------------------------

    const projectTechnologies = [
      ["E-Commerce Platform", "Next.js"],
      ["E-Commerce Platform", "Node.js"],
      ["E-Commerce Platform", "MongoDB"],
      ["E-Commerce Platform", "Tailwind CSS"],

      ["AI Interview Platform", "Next.js"],
      ["AI Interview Platform", "TypeScript"],
      ["AI Interview Platform", "Apollo GraphQL"],
      ["AI Interview Platform", "PostgreSQL"],

      ["Content Management System", "Nuxt.js"],
      ["Content Management System", "Node.js"],
      ["Content Management System", "MongoDB"],

      ["Analytics Dashboard", "React"],
      ["Analytics Dashboard", "TypeScript"],
      ["Analytics Dashboard", "Redux Toolkit"],
      ["Analytics Dashboard", "PostgreSQL"],

      ["Real-Time Collaboration App", "Next.js"],
      ["Real-Time Collaboration App", "Node.js"],
      ["Real-Time Collaboration App", "Apollo GraphQL"],

      ["Developer Portfolio", "Next.js"],
      ["Developer Portfolio", "Tailwind CSS"],
    ];

    for (const [project, technology] of projectTechnologies) {
      await session.run(
        `
        MATCH (p:Project {name: $project})
        MATCH (t:Technology {name: $technology})
        CREATE (p)-[:USES]->(t)
        `,
        { project, technology }
      );
    }

    // --------------------------------------------------
    // Skill → Related Skill
    // --------------------------------------------------

    const skillRelationships = [
      ["JavaScript", "TypeScript"],
      ["JavaScript", "React"],
      ["JavaScript", "Node.js"],
      ["TypeScript", "React"],
      ["TypeScript", "Node.js"],
      ["React", "UI Development"],
      ["React", "State Management"],
      ["Node.js", "Backend Development"],
      ["GraphQL", "REST API"],
      ["Backend Development", "Database Design"],
      ["Backend Development", "System Design"],
    ];

    for (const [from, to] of skillRelationships) {
      await session.run(
        `
        MATCH (a:Skill {name: $from})
        MATCH (b:Skill {name: $to})
        CREATE (a)-[:RELATED_TO]->(b)
        CREATE (b)-[:RELATED_TO]->(a)
        `,
        { from, to }
      );
    }

    // --------------------------------------------------
    // Technology → Related Technology
    // --------------------------------------------------

// Technology → Technology
const technologyRelationships = [
  ["Express.js", "Node.js"],
  ["MongoDB", "Node.js"],
  ["PostgreSQL", "Node.js"],
  ["Docker", "AWS"],
];

for (const [from, to] of technologyRelationships) {
  await session.run(
    `
    MATCH (a:Technology {name: $from})
    MATCH (b:Technology {name: $to})
    CREATE (a)-[:RELATED_TO]->(b)
    CREATE (b)-[:RELATED_TO]->(a)
    `,
    { from, to }
  );
}

// Technology → Skill
const technologySkillRelationships = [
  ["Next.js", "React"],
  ["Next.js", "TypeScript"],
  ["Nuxt.js", "Vue"],
  ["Apollo GraphQL", "GraphQL"],
  ["Redux Toolkit", "React"],
  ["Tailwind CSS", "UI Development"],
];
 
for (const [technology, skill] of technologySkillRelationships) {
  await session.run(
    `
    MATCH (t:Technology {name: $technology})
    MATCH (s:Skill {name: $skill})
    CREATE (t)-[:RELATED_TO]->(s)
    CREATE (s)-[:RELATED_TO]->(t)
    `,
    { technology, skill }
  );
}

    // --------------------------------------------------
    // Job Role → Required Skills
    // --------------------------------------------------

    const roleSkills = [
      ["Frontend Engineer", "JavaScript"],
      ["Frontend Engineer", "TypeScript"],
      ["Frontend Engineer", "React"],
      ["Frontend Engineer", "UI Development"],

      ["Full Stack Engineer", "JavaScript"],
      ["Full Stack Engineer", "TypeScript"],
      ["Full Stack Engineer", "React"],
      ["Full Stack Engineer", "Node.js"],
      ["Full Stack Engineer", "Database Design"],

      ["Backend Engineer", "Node.js"],
      ["Backend Engineer", "Backend Development"],
      ["Backend Engineer", "Database Design"],
      ["Backend Engineer", "System Design"],

      ["React Developer", "JavaScript"],
      ["React Developer", "React"],
      ["React Developer", "State Management"],

      ["Node.js Developer", "JavaScript"],
      ["Node.js Developer", "Node.js"],
      ["Node.js Developer", "Backend Development"],

      ["UI Engineer", "React"],
      ["UI Engineer", "UI Development"],
      ["UI Engineer", "State Management"],

      ["Software Engineer", "JavaScript"],
      ["Software Engineer", "TypeScript"],
      ["Software Engineer", "System Design"],
    ];

    for (const [role, skill] of roleSkills) {
      await session.run(
        `
        MATCH (r:JobRole {name: $role})
        MATCH (s:Skill {name: $skill})
        CREATE (r)-[:REQUIRES]->(s)
        `,
        { role, skill }
      );
    }

    // --------------------------------------------------
    // Company → Job Role
    // --------------------------------------------------

    const companyRoles = [
      ["TechNova", "Frontend Engineer"],
      ["TechNova", "Full Stack Engineer"],
      ["CloudWorks", "Backend Engineer"],
      ["CloudWorks", "Node.js Developer"],
      ["DataSphere", "Software Engineer"],
      ["DataSphere", "Backend Engineer"],
      ["InnovateLabs", "React Developer"],
      ["InnovateLabs", "UI Engineer"],
      ["InnovateLabs", "Full Stack Engineer"],
    ];

    for (const [company, role] of companyRoles) {
      await session.run(
        `
        MATCH (c:Company {name: $company})
        MATCH (r:JobRole {name: $role})
        CREATE (c)-[:HIRES_FOR]->(r)
        `,
        { company, role }
      );
    }

    console.log("✅ CareerGraph seed completed successfully!");
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exitCode = 1;
  } finally {
    await session.close();
    await driver.close();
  }
}

seed();