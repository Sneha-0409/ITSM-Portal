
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
const knowledgeArticles = [
    {
        articleCode: "KB-001",
        title: "SAP Password Reset",
        category: "Software",
        description: "Guidance for resetting your SAP account password.",
        content: "Employees who need to reset their SAP password should contact the designated SAP password management officer.",
        designatedOfficer: "Officer 1",
        designation: "SAP Password Management",
    },
    {
        articleCode: "KB-002",
        title: "Troubleshooting Network Connectivity",
        category: "Others",
        description: "Resolve common network connectivity issues.",
        content: "Check your network connection and restart your system. If the issue persists, contact the designated IT support officer.",
        designatedOfficer: "Officer 2",
        designation: "Network Support",
    },
    {
        articleCode: "KB-003",
        title: "Printer Troubleshooting Guide",
        category: "Hardware",
        description: "Solutions for common printer problems.",
        content: "Check the printer power supply, cable connections and print queue. If the problem continues, contact the designated hardware support officer.",
        designatedOfficer: "Officer 3",
        designation: "Hardware Support",
    },
    {
        articleCode: "KB-004",
        title: "Official Email Configuration",
        category: "Software",
        description: "Guidance for configuring official email.",
        content: "For official email configuration and related issues, contact the designated software support officer.",
        designatedOfficer: "Officer 2",
        designation: "Software Support",
    },
    {
        articleCode: "KB-005",
        title: "Software Installation Request",
        category: "Software",
        description: "Learn how to request software installation.",
        content: "Employees requiring software installation should contact the designated software support officer and follow the applicable approval process.",
        designatedOfficer: "Officer 2",
        designation: "Software Support",
    },
    {
        articleCode: "KB-006",
        title: "Cybersecurity Guidelines",
        category: "Others",
        description: "Important cybersecurity practices for employees.",
        content: "Avoid suspicious links, protect your login credentials and report suspected security incidents through the appropriate NCL reporting channel.",
        designatedOfficer: "Officer 1",
        designation: "Cybersecurity Support",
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

async function main() {
    await seedUsers();
    await seedKnowledgeArticles();
}

main()
    .catch((error) => {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

async function seedKnowledgeArticles() {
    for (const article of knowledgeArticles) {
        await prisma.knowledgeArticle.upsert({
            where: {
                articleCode: article.articleCode,
            },
            update: article,
            create: article,
        });

        console.log(`Created/updated article: ${article.articleCode}`);
    }

    console.log("\nSuccessfully seeded all 6 Knowledge Base articles!");
}