import express from "express";
import {
    authenticateToken,
    authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticateToken);

// Admin-only routes
// GET /api/knowledge-base

router.get(
    "/",
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;

            const isAdmin = req.user.role === "ADMIN";

            const articles = await prisma.knowledgeArticle.findMany({
                where: isAdmin
                    ? {}
                    : { isPublished: true },

                orderBy: {
                    createdAt: "desc"
                }
            });

            return res.status(200).json({
                success: true,
                articles
            });

        } catch (error) {
            console.error("Fetch knowledge articles error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch knowledge articles."
            });
        }
    }
);

// GET /api/knowledge-base/:articleCode
// Fetch individual article details

router.get(
    "/:articleCode",
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;
            const { articleCode } = req.params;

            const isAdmin = req.user.role === "ADMIN";

            const article = await prisma.knowledgeArticle.findFirst({
                where: {
                    articleCode,
                    ...(isAdmin ? {} : { isPublished: true })
                }
            });

            if (!article) {
                return res.status(404).json({
                    success: false,
                    message: "Knowledge Base article not found."
                });
            }

            return res.status(200).json({
                success: true,
                article
            });

        } catch (error) {
            console.error("Fetch knowledge article error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch knowledge article."
            });
        }
    }
);

// POST /api/knowledge-base
// Create a knowledge article
router.post(
    "/",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;

            const {
                title,
                description,
                content,
                category,
                designatedOfficer,
                designatedOfficerEmployeeId,
                designation,
                officerContact,
                isPublished
            } = req.body;

            if (
                !title?.trim() ||
                !description?.trim() ||
                !content?.trim() ||
                !category?.trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Title, description, content and category are required."
                });
            }

            const article = await prisma.knowledgeArticle.create({
                data: {
                    articleCode: `KB-${Date.now()}`,
                    title: title.trim(),
                    description: description.trim(),
                    content: content.trim(),
                    category: category.trim(),
                    designatedOfficer: designatedOfficer || null,
                    designatedOfficerEmployeeId: designatedOfficerEmployeeId || null,
                    designation: designation || null,
                    officerContact: officerContact || null,
                    isPublished: Boolean(isPublished),
                    authorId: req.user.userId
                }
            });

            await prisma.auditLog.create({
                data: {
                    userId: req.user.userId,
                    action: "CREATE",
                    entity: "KNOWLEDGE_BASE",
                    entityId: article.id,
                    description: isPublished
                        ? `Published knowledge article: ${article.title}`
                        : `Created knowledge article (Draft): ${article.title}`
                }
            });

            return res.status(201).json({
                success: true,
                message: "Knowledge article created successfully.",
                article
            });
        } catch (error) {
            console.error("Create knowledge article error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to create knowledge article."
            });
        }
    }
)

// PATCH /api/knowledge-base/:id
// Update a knowledge article
router.patch(
    "/:id",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;
            const {
                title,
                description,
                content,
                category,
                designatedOfficer,
                designatedOfficerEmployeeId,
                designation,
                officerContact,
                isPublished
            } = req.body;

            const existingArticle =
                await prisma.knowledgeArticle.findUnique({
                    where: { id: req.params.id }
                });

            if (!existingArticle) {
                return res.status(404).json({
                    success: false,
                    message: "Knowledge article not found."
                });
            }

            const article = await prisma.$transaction(async (tx) => {
                const updatedArticle =
                    await tx.knowledgeArticle.update({
                        where: { id: req.params.id },
                        data: {
                            title: title?.trim() ?? existingArticle.title,
                            description: description?.trim() ?? existingArticle.description,
                            content: content?.trim() ?? existingArticle.content,
                            category: category?.trim() ?? existingArticle.category,
                            designatedOfficer:
                                designatedOfficer ?? existingArticle.designatedOfficer,
                            designatedOfficerEmployeeId:
                                designatedOfficerEmployeeId ?? existingArticle.designatedOfficerEmployeeId,
                            designation:
                                designation ?? existingArticle.designation,
                            officerContact:
                                officerContact ?? existingArticle.officerContact,
                            isPublished:
                                isPublished ?? existingArticle.isPublished
                        }
                    });

                await tx.auditLog.create({
                    data: {
                        userId: req.user.userId,
                        action: "UPDATE",
                        entity: "KNOWLEDGE_BASE",
                        entityId: updatedArticle.id,
                        description: `Updated knowledge article: ${updatedArticle.title} (Status: ${updatedArticle.isPublished ? "Published" : "Draft"})`
                    }
                });

                return updatedArticle;
            });

            return res.status(200).json({
                success: true,
                message: "Knowledge article updated successfully.",
                article
            });
        } catch (error) {
            console.error("Update knowledge article error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to update knowledge article."
            });
        }
    }
);

// DELETE /api/knowledge-base/:id
// Delete a knowledge article
router.delete(
    "/:id",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;

            const existingArticle =
                await prisma.knowledgeArticle.findUnique({
                    where: { id: req.params.id }
                });

            if (!existingArticle) {
                return res.status(404).json({
                    success: false,
                    message: "Knowledge article not found."
                });
            }

            await prisma.$transaction(async (tx) => {
                await tx.auditLog.create({
                    data: {
                        userId: req.user.userId,
                        action: "DELETE",
                        entity: "KNOWLEDGE_BASE",
                        entityId: existingArticle.id,
                        description: `Deleted knowledge article: ${existingArticle.title}`
                    }
                });

                await tx.knowledgeArticle.delete({
                    where: { id: req.params.id }
                });
            });

            return res.status(200).json({
                success: true,
                message: "Knowledge article deleted successfully."
            });
        } catch (error) {
            console.error("Delete knowledge article error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to delete knowledge article."
            });
        }
    }
);

export default router;