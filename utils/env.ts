import dotenv from "dotenv";

dotenv.config();

export function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value || value.trim().length === 0) {
    throw new Error(
      `Missing required environment variable: ${name}. Add it to your .env file before running tests.`,
    );
  }

  return value;
}
