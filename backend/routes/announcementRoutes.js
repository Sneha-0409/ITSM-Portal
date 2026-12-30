
import express from "express";
import {
    authenticateToken,
    authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticateToken);

// GET /api/announcements
// Fetch all announcements
router.get(
    "/",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;

            const announcements = await prisma.announcement.findMany({
                orderBy: {
                    createdAt: "desc"
                }
            });

            return res.status(200).json({
                success: true,
                announcements
            });
        } catch (error) {
            console.error("Fetch announcements error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch announcements."
            });
        }
    }
);

// POST /api/announcements
// Create an announcement
router.post(
    "/",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;

            const { title, category, isPublished } = req.body;

            if (!title?.trim() || !category?.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Title and category are required."
                });
            }

            if (typeof isPublished !== "boolean") {
                return res.status(400).json({
                    success: false,
                    message: "A valid announcement status is required."
                });
            }

            const announcement = await prisma.$transaction(async (tx) => {
                const created = await tx.announcement.create({
                    data: {
                        title: title.trim(),
                        category: category.trim(),
                        isPublished,
                        publishedAt: isPublished ? new Date() : null,
                        authorId: req.user.userId
                    }
                });

                await tx.auditLog.create({
                    data: {
                        userId: req.user.userId,
                        action: "CREATE",
                        entity: "ANNOUNCEMENT",
                        entityId: created.id,
                        description: isPublished
                            ? `Published announcement: ${created.title}`
                            : `Created announcement (Draft): ${created.title}`
                    }
                });

                return created;
            });

            return res.status(201).json({
                success: true,
                message: "Announcement created successfully.",
                announcement
            });
        } catch (error) {
            console.error("Create announcement error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to create announcement."
            });
        }
    }
);

// PATCH /api/announcements/:id
// Update an announcement
router.patch(
    "/:id",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;

            const { title, category, isPublished } = req.body;

            const existing = await prisma.announcement.findUnique({
                where: { id: req.params.id }
            });

            if (!existing) {
                return res.status(404).json({
                    success: false,
                    message: "Announcement not found."
                });
            }

            if (isPublished !== undefined && typeof isPublished !== "boolean") {
                return res.status(400).json({
                    success: false,
                    message: "Invalid announcement status."
                });
            }

            const updated = await prisma.$transaction(async (tx) => {
                const updatedAnnouncement = await tx.announcement.update({
                    where: { id: req.params.id },
                    data: {
                        title: title?.trim() ?? existing.title,
                        category: category?.trim() ?? existing.category,
                        isPublished: isPublished ?? existing.isPublished,
                        publishedAt:
                            isPublished === undefined
                                ? existing.publishedAt
                                : isPublished
                                    ? existing.publishedAt ?? new Date()
                                    : null
                    }
                });

                await tx.auditLog.create({
                    data: {
                        userId: req.user.userId,
                        action: "UPDATE",
                        entity: "ANNOUNCEMENT",
                        entityId: updatedAnnouncement.id,
                        description: `Updated announcement: ${updatedAnnouncement.title} (Status: ${updatedAnnouncement.isPublished ? "Published" : "Draft"})`
                    }
                });

                return updatedAnnouncement;
            });

            return res.status(200).json({
                success: true,
                message: "Announcement updated successfully.",
                announcement: updated
            });
        } catch (error) {
            console.error("Update announcement error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to update announcement."
            });
        }
    }
);

// DELETE /api/announcements/:id
// Delete an announcement
router.delete(
    "/:id",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;

            const existing = await prisma.announcement.findUnique({
                where: { id: req.params.id }
            });

            if (!existing) {
                return res.status(404).json({
                    success: false,
                    message: "Announcement not found."
                });
            }

            await prisma.$transaction(async (tx) => {
                await tx.auditLog.create({
                    data: {
                        userId: req.user.userId,
                        action: "DELETE",
                        entity: "ANNOUNCEMENT",
                        entityId: existing.id,
                        description: `Deleted announcement: ${existing.title}`
                    }
                });

                await tx.announcement.delete({
                    where: { id: req.params.id }
                });
            });

            return res.status(200).json({
                success: true,
                message: "Announcement deleted successfully."
            });
        } catch (error) {
            console.error("Delete announcement error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to delete announcement."
            });
        }
    }
);

export default router;
