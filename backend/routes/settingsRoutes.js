
import express from "express";
import { authenticateToken, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/settings - Fetch portal settings
router.get("/", authenticateToken, authorizeRoles("ADMIN"), async (req, res) => {
    try {
        const prisma = req.app.locals.prisma;

        let settings = await prisma.portalSettings.findUnique({
            where: { id: 1 },
        });

        // Create default settings if they do not exist
        if (!settings) {
            settings = await prisma.portalSettings.create({
                data: { id: 1 },
            });
        }

        return res.status(200).json({
            success: true,
            settings,
        });
    } catch (error) {
        console.error("Fetch settings error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch portal settings",
        });
    }
});

// PUT /api/settings - Update portal settings
router.put("/", authenticateToken, authorizeRoles("ADMIN"), async (req, res) => {
    try {
        const prisma = req.app.locals.prisma;

        const {
            portalName,
            organizationName,
            supportEmail,
            supportPhone,
            emailNotifications,
            inAppNotifications,
            newTicketNotifications,
            ticketStatusNotifications,
            slaBreachNotifications,
            sessionTimeout,
            maxLoginAttempts,
        } = req.body;

        if (
            ![15, 30, 60, 120].includes(Number(sessionTimeout)) ||
            ![3, 5, 7, 10].includes(Number(maxLoginAttempts))
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid security settings",
            });
        }

        const settings = await prisma.portalSettings.upsert({
            where: { id: 1 },
            update: {
                portalName,
                organizationName,
                supportEmail,
                supportPhone,
                emailNotifications,
                inAppNotifications,
                newTicketNotifications,
                ticketStatusNotifications,
                slaBreachNotifications,
                sessionTimeout: Number(sessionTimeout),
                maxLoginAttempts: Number(maxLoginAttempts),
            },
            create: {
                id: 1,
                portalName,
                organizationName,
                supportEmail,
                supportPhone,
                emailNotifications,
                inAppNotifications,
                newTicketNotifications,
                ticketStatusNotifications,
                slaBreachNotifications,
                sessionTimeout: Number(sessionTimeout),
                maxLoginAttempts: Number(maxLoginAttempts),
            },
        });

        return res.status(200).json({
            success: true,
            message: "Portal settings updated successfully",
            settings,
        });
    } catch (error) {
        console.error("Update settings error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update portal settings",
        });
    }
});

export default router;
