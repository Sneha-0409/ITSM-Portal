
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


// PATCH /api/users/engineers/:id/availability
// Admin updates an engineer's availability

router.patch(
    "/engineers/:id/availability",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;
            const { availability } = req.body;
            const engineerId = req.params.id;

            // Validate availability
            if (!["Available", "On Leave"].includes(availability)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid availability status."
                });
            }

            // Check whether the engineer exists
            const engineer = await prisma.user.findFirst({
                where: {
                    id: engineerId,
                    role: "TECHNICAL_ENGINEER",
                    isActive: true
                }
            });

            if (!engineer) {
                return res.status(404).json({
                    success: false,
                    message: "Technical Engineer not found."
                });
            }

            // Save availability in PostgreSQL
            const updatedProfile = await prisma.engineerProfile.upsert({
                where: {
                    userId: engineerId
                },
                update: {
                    availability
                },
                create: {
                    userId: engineerId,
                    availability
                }
            });

            return res.status(200).json({
                success: true,
                message: "Engineer availability updated successfully.",
                availability: updatedProfile.availability
            });

        } catch (error) {
            console.error("Update engineer availability error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to update engineer availability."
            });
        }
    }
);


export default router;
