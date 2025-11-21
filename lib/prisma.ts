import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import * as PrismaModule from "../generated/prisma/client.js";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaModule.PrismaClient({ adapter });

export { prisma };
