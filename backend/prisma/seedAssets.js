
import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    options: "-c timezone=UTC",
});

const prisma = new PrismaClient({ adapter });

async function seedAssets() {
    try {
        // Find Demo Employee
        const employee = await prisma.user.findUnique({
            where: {
                employeeId: "099999"
            }
        });

        if (!employee) {
            throw new Error("Demo Employee not found in database");
        }

        const demoAssets = [
            {
                assetTag: "AST-1001",
                name: "Dell Laptop",
                serialNumber: "DL-NCL-2026-001",
                assignedDate: new Date("2026-01-15"),
                status: "ACTIVE",
                assignedToId: employee.id
            },
            {
                assetTag: "AST-1002",
                name: "Dell Monitor",
                serialNumber: "DM-NCL-2026-002",
                assignedDate: new Date("2026-01-15"),
                status: "ACTIVE",
                assignedToId: employee.id
            },
            {
                assetTag: "AST-1003",
                name: "Wireless Keyboard & Mouse",
                serialNumber: "WK-NCL-2026-003",
                assignedDate: new Date("2026-02-10"),
                status: "ACTIVE",
                assignedToId: employee.id
            },
            {
                assetTag: "AST-1004",
                name: "HP Printer",
                serialNumber: "HP-NCL-2026-004",
                assignedDate: new Date("2026-03-05"),
                status: "UNDER_MAINTENANCE",
                assignedToId: employee.id
            }
        ];

        for (const asset of demoAssets) {
            await prisma.asset.upsert({
                where: {
                    assetTag: asset.assetTag
                },
                update: asset,
                create: asset
            });
        }

        console.log("Four demo assets seeded successfully!");

    } catch (error) {
        console.error("Asset seeding error:", error);
    } finally {
        await prisma.$disconnect();
    }
}

seedAssets();
