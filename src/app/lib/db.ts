import dotenv from "dotenv";
import neo4j from "neo4j-driver";

dotenv.config({ path: ".env.local" });

const uri = process.env.COGNODB_URI;
const username = process.env.COGNODB_USERNAME;
const password = process.env.COGNODB_PASSWORD;

if (!uri || !username || !password) {
  throw new Error(
    "Missing CognoDB environment variables. Check COGNODB_URI, COGNODB_USERNAME and COGNODB_PASSWORD."
  );
}

export const driver = neo4j.driver(
  uri,
  neo4j.auth.basic(username, password)
);

export async function verifyDatabaseConnection() {
  const session = driver.session();

  try {
    const result = await session.run("RETURN 1 AS connected");

    const connected = result.records[0].get("connected");

    return connected.toNumber() === 1;
  } finally {
    await session.close();
  }
}