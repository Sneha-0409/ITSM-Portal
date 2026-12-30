import "dotenv/config";
import { PrismaClient } from "./generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

const policies = [
    {
        name: "Critical Priority SLA",
        priority: "CRITICAL",
        resolutionTime: 4,
    },
    {
        name: "Medium Priority SLA",
        priority: "MEDIUM",
        resolutionTime: 12,
    },
    {
        name: "Low Priority SLA",
        priority: "LOW",
        resolutionTime: 24,
    },
];

async function seedSlaPolicies() {
    for (const policy of policies) {
        await prisma.sLAPolicy.upsert({
            where: {
                priority: policy.priority,
            },
            update: {
                ...policy,
                isActive: true,
            },
            create: policy,
        });

        console.log(`Configured ${policy.priority} SLA`);
    }

    console.log("\nAll 3 SLA policies configured successfully!");
}

seedSlaPolicies()
    .catch((error) => {
        console.error("SLA seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });