
import express from "express";
import {
    authenticateToken,
    authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticateToken);

// GET /api/users/engineers
// Admin can view all active Technical Engineers

router.get(
    "/engineers",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;

            const engineers = await prisma.user.findMany({
                where: {
                    role: "TECHNICAL_ENGINEER",
                    isActive: true,
                },
                select: {
                    id: true,
                    employeeId: true,
                    name: true,
                    email: true,
                    designation: true,
                    department: true,
                    engineerProfile: {
                        select: {
                            specialization: true,
                            availability: true,
                        },
                    },
                },
                orderBy: {
                    name: "asc",
                },
            });

            return res.status(200).json({
                success: true,
                count: engineers.length,
                engineers,
            });

        } catch (error) {
            console.error("Fetch engineers error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch engineers.",
            });
        }
    }
);

export default router;
