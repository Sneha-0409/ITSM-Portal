import "dotenv/config";
import express from "express";
import cors from "cors";

import { PrismaClient } from "./generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import authRoutes from "./routes/authRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import slaRoutes from "./routes/slaRoutes.js";
import { startSlaBreachMonitor } from "./jobs/slaBreachMonitor.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import auditRoutes from "./routes/auditRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";
import knowledgeBaseRoutes from "./routes/knowledgeBaseRoutes.js";
import announcementRoutes from "./routes/announcementRoutes.js";
import assetRoutes from "./routes/assetRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

// PostgreSQL connection through Prisma
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    options: "-c timezone=UTC",
});

const prisma = new PrismaClient({ adapter });

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/users", userRoutes);
app.use("/api/sla", slaRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/audit-logs", auditRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/knowledge-base", knowledgeBaseRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/assets", assetRoutes);

app.locals.prisma = prisma;

app.get("/", (req, res) => {
    res.send("NCL ITSM Portal Backend is running");
});

// Health check and database connection test
app.get("/api/health", async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;

        res.status(200).json({
            success: true,
            message: "Backend and PostgreSQL are connected successfully",
            database: "Connected",
        });
    } catch (error) {
        console.error("Database connection error:", error);

        res.status(500).json({
            success: false,
            message: "Database connection failed",
            database: "Disconnected",
        });
    }
});

// Start server
async function startServer() {
    try {
        await prisma.$connect();

        const timezoneCheck = await prisma.$queryRaw`
    SHOW TIME ZONE
`;

        console.log("Backend database timezone:", timezoneCheck);

        console.log("PostgreSQL connected successfully");

        // Start automatic SLA breach monitoring
        startSlaBreachMonitor(prisma);

        app.listen(PORT, () => {
            console.log(`NCL ITSM Backend running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start backend:", error);
        await prisma.$disconnect();
        process.exit(1);
    }
}

process.on("SIGINT", async () => {
    await prisma.$disconnect();
    process.exit(0);
});

process.on("SIGTERM", async () => {
    await prisma.$disconnect();
    process.exit(0);
});

console.log("Node server time:", new Date().toString());
console.log("Node UTC time:", new Date().toISOString());

startServer();