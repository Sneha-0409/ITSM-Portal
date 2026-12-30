
import "dotenv/config";
import bcrypt from "bcryptjs";

import { PrismaClient } from "./generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

// Temporary password for initial development accounts
const DEFAULT_PASSWORD = process.env.SEED_DEFAULT_PASSWORD;

if (!DEFAULT_PASSWORD) {
    throw new Error("SEED_DEFAULT_PASSWORD is missing from .env");
}

const accounts = [
    {
        employeeId: "094672",
        name: "Sneha Sharma",
        email: "sneha@ncl.in",
        designation: "Employee",
        department: null,
        role: "EMPLOYEE",
    },
    {
        employeeId: "099999",
        name: "Demo Employee",
        email: "demo@ncl.in",
        designation: "Employee",
        department: null,
        role: "EMPLOYEE",
    },
    {
        employeeId: "099998",
        name: "Test Employee",
        email: "test.employee@ncl.in",
        designation: "Employee",
        department: "Systems Department",
        role: "EMPLOYEE",
    },
    {
        employeeId: "ADMIN001",
        name: "NCL Admin",
        email: "admin@ncl.in",
        designation: "Administrator",
        department: "IT Department",
        role: "ADMIN",
    },
    {
        employeeId: "094674",
        name: "Amit Verma",
        email: "amit.verma@ncl.co.in",
        designation: "Technical Engineer",
        department: "Systems Department",
        role: "TECHNICAL_ENGINEER",
        specialization: "Hardware",
    },
    {
        employeeId: "094673",
        name: "Priya Singh",
        email: "priya.singh@ncl.co.in",
        designation: "Technical Engineer",
        department: "Systems Department",
        role: "TECHNICAL_ENGINEER",
        specialization: "Software",
    },
    {
        employeeId: "094676",
        name: "Rahul Kumar",
        email: "rahul.kumar@ncl.co.in",
        designation: "Technical Engineer",
        department: "Systems Department",
        role: "TECHNICAL_ENGINEER",
        specialization: "Network",
    },
    {
        employeeId: "094677",
        name: "Neha Sharma",
        email: "neha.sharma@ncl.co.in",
        designation: "Technical Engineer",
        department: "Systems Department",
        role: "TECHNICAL_ENGINEER",
        specialization: "Hardware",
    },
    {
        employeeId: "094678",
        name: "Rohit Verma",
        email: "rohit.verma@ncl.co.in",
        designation: "Technical Engineer",
        department: "Systems Department",
        role: "TECHNICAL_ENGINEER",
        specialization: "Software",
    },
];

async function seedUsers() {
    const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, 12);

    for (const account of accounts) {
        const { specialization, ...userData } = account;

        const user = await prisma.user.upsert({
            where: {
                employeeId: account.employeeId,
            },
            update: {
                ...userData,
                password: hashedPassword,
            },
            create: {
                ...userData,
                password: hashedPassword,
            },
        });

        if (account.role === "TECHNICAL_ENGINEER") {
            await prisma.engineerProfile.upsert({
                where: {
                    userId: user.id,
                },
                update: {
                    specialization,
                },
                create: {
                    userId: user.id,
                    specialization,
                },
            });
        }

        console.log(`Created/updated: ${user.name} (${user.employeeId})`);
    }

    console.log("\nSuccessfully seeded all 9 accounts!");
}

seedUsers()
    .catch((error) => {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
