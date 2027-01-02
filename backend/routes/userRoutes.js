
import express from "express";
import {
    authenticateToken,
    authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticateToken);

// GET /api/users
// Admin can view all registered users

router.get(
    "/",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;

            const users = await prisma.user.findMany({
                select: {
                    id: true,
                    employeeId: true,
                    name: true,
                    email: true,
                    designation: true,
                    department: true,
                    role: true,
                    isActive: true,
                    lastLogin: true,
                },
                orderBy: {
                    name: "asc",
                },
            });

            return res.status(200).json({
                success: true,
                count: users.length,
                users,
            });

        } catch (error) {
            console.error("Fetch users error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch users.",
            });
        }
    }
);

// GET /api/users/lookup/:employeeId
// Admin searches for an employee using their Employee ID

router.get(
    "/lookup/:employeeId",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;
            const { employeeId } = req.params;

            if (!employeeId?.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Employee ID is required."
                });
            }

            const employee = await prisma.user.findUnique({
                where: {
                    employeeId: employeeId.trim()
                },
                select: {
                    id: true,
                    employeeId: true,
                    name: true,
                    designation: true,
                    phone: true,
                    department: true,
                    role: true,
                    isActive: true
                }
            });

            if (!employee || !employee.isActive) {
                return res.status(404).json({
                    success: false,
                    message: "Active employee not found."
                });
            }

            return res.status(200).json({
                success: true,
                message: "Employee found successfully.",
                employee
            });

        } catch (error) {
            console.error("Employee lookup error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to search for employee."
            });
        }
    }
);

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
                    isActive: true,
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


// GET /api/users/:id/assets
// Admin can view assets assigned to a particular employee

router.get(
    "/:id/assets",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;
            const employeeId = req.params.id;

            // Verify employee exists
            const employee = await prisma.user.findUnique({
                where: {
                    id: employeeId
                },
                select: {
                    id: true,
                    employeeId: true,
                    name: true
                }
            });

            if (!employee) {
                return res.status(404).json({
                    success: false,
                    message: "Employee not found."
                });
            }

            // Fetch employee's assigned assets
            const assets = await prisma.asset.findMany({
                where: {
                    assignedToId: employeeId
                },
                orderBy: {
                    createdAt: "desc"
                }
            });

            return res.status(200).json({
                success: true,
                count: assets.length,
                assets
            });

        } catch (error) {
            console.error("Fetch employee assets error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch employee assets."
            });
        }
    }
);


// PATCH /api/users/:id/access
// Admin enables or disables a user account

router.patch(
    "/:id/access",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;
            const userId = req.params.id;
            const { isActive } = req.body;

            if (typeof isActive !== "boolean") {
                return res.status(400).json({
                    success: false,
                    message: "Invalid account access status."
                });
            }

            const user = await prisma.user.update({
                where: {
                    id: userId
                },
                data: {
                    isActive
                },
                select: {
                    id: true,
                    isActive: true
                }
            });

            return res.status(200).json({
                success: true,
                message: "Account access updated successfully.",
                user
            });

        } catch (error) {
            console.error("Update account access error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to update account access."
            });
        }
    }
);


export default router;
