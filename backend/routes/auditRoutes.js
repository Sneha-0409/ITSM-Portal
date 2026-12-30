
import express from "express";
import {
    authenticateToken,
    authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticateToken);
router.use(authorizeRoles("ADMIN"));

// GET /api/audit-logs
// Fetch all audit logs from PostgreSQL
router.get("/", async (req, res) => {
    try {
        const prisma = req.app.locals.prisma;

        const logs = await prisma.auditLog.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        employeeId: true,
                        role: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            count: logs.length,
            logs
        });

    } catch (error) {
        console.error("Fetch audit logs error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch audit logs."
        });
    }
});

export default router;
