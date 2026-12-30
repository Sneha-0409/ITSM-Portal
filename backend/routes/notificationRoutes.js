
import express from "express";
import {
    authenticateToken,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticateToken);

// ---------------------------------------------
// 1. GET ALL NOTIFICATIONS FOR LOGGED-IN USER
// GET /api/notifications
// ---------------------------------------------

router.get("/", async (req, res) => {
    try {
        const prisma = req.app.locals.prisma;

        const notifications = await prisma.notification.findMany({
            where: {
                userId: req.user.userId,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        const unreadCount = notifications.filter(
            (notification) => !notification.isRead
        ).length;

        return res.status(200).json({
            success: true,
            count: notifications.length,
            unreadCount,
            notifications,
        });

    } catch (error) {
        console.error("Fetch notifications error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch notifications.",
        });
    }
});

// ---------------------------------------------
// 2. MARK ONE NOTIFICATION AS READ
// PATCH /api/notifications/:id/read
// ---------------------------------------------

router.patch("/:id/read", async (req, res) => {
    try {
        const prisma = req.app.locals.prisma;

        const notification = await prisma.notification.findFirst({
            where: {
                id: req.params.id,
                userId: req.user.userId,
            },
        });

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found.",
            });
        }

        const updatedNotification = await prisma.notification.update({
            where: {
                id: notification.id,
            },
            data: {
                isRead: true,
            },
        });

        return res.status(200).json({
            success: true,
            message: "Notification marked as read.",
            notification: updatedNotification,
        });

    } catch (error) {
        console.error("Mark notification read error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update notification.",
        });
    }
});

// ---------------------------------------------
// 3. MARK ALL NOTIFICATIONS AS READ
// PATCH /api/notifications/read-all
// ---------------------------------------------

router.patch("/read-all", async (req, res) => {
    try {
        const prisma = req.app.locals.prisma;

        const result = await prisma.notification.updateMany({
            where: {
                userId: req.user.userId,
                isRead: false,
            },
            data: {
                isRead: true,
            },
        });

        return res.status(200).json({
            success: true,
            message: "All notifications marked as read.",
            updatedCount: result.count,
        });

    } catch (error) {
        console.error("Mark all notifications read error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update notifications.",
        });
    }
});

export default router;
