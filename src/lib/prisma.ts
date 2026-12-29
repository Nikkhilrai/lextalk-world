import { PrismaClient } from "@prisma/client";
// Force reload
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = global as unknown as {
    prisma: PrismaClient | undefined;
};

// Create a function to instantiate the client to avoid connection issues in dev
function createPrismaClient() {
    // While the main Neon database is paused, production runs on a temporary one.
    // To switch back: disconnect lextalk-temp-db in Vercel (removes TEMP_*) and redeploy.
    const connectionString = process.env.TEMP_DATABASE_URL || process.env.DATABASE_URL;
    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);
    return new PrismaClient({ adapter });
}

// Export the singleton client
export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}
