
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";
import { departments } from "../src/data/departments.js";
import { roles } from "../src/data/roles.js";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is not defined.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const seed = async () => {
    // Clear existing records so the seed can be safely rerun.
    await prisma.employee.deleteMany();
    await prisma.department.deleteMany();
    await prisma.role.deleteMany();

    // Seed departments and their employees.
    for (const department of departments) {
        await prisma.department.create({
            data: {
                name: department.name,
                employees: {
                    create: department.employees
                }
            }
        });
    }

    // Seed organizational roles.
    await prisma.role.createMany({
        data: roles
    });

    console.log("Database seeded successfully.");
};

seed()
    .catch((error) => {
        console.error("Error seeding database:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
