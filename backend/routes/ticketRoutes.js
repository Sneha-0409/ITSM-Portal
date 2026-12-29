
import express from "express";
import {
    authenticateToken,
    authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

const getPrisma = (req) => req.app.locals.prisma;

// Calculate priority from impact and urgency
const calculatePriority = (impact, urgency) => {
    if (impact === "HIGH" && urgency === "HIGH") return "CRITICAL";

    if (
        (impact === "HIGH" && urgency === "MEDIUM") ||
        (impact === "MEDIUM" && urgency === "HIGH")
    ) return "HIGH";

    if (impact === "LOW" && urgency === "LOW") return "LOW";

    return "MEDIUM";
};

// Generate a readable ticket number
const generateTicketNumber = () => {
    return `NCL-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
};

// All ticket routes require authentication
router.use(authenticateToken);

// --------------------------------------------------
// 1. EMPLOYEE CREATES A TICKET
// POST /api/tickets
// --------------------------------------------------

router.post("/", authorizeRoles("EMPLOYEE"), async (req, res) => {
    try {
        const prisma = getPrisma(req);
        const { subject, description, category, impact, urgency } = req.body;

        if (!subject?.trim() || !description?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Subject and description are required.",
            });
        }

        if (!["HARDWARE", "SOFTWARE", "OTHERS"].includes(category)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket category.",
            });
        }

        if (!["LOW", "MEDIUM", "HIGH"].includes(impact)) {
            return res.status(400).json({
                success: false,
                message: "Invalid impact value.",
            });
        }

        if (!["LOW", "MEDIUM", "HIGH"].includes(urgency)) {
            return res.status(400).json({
                success: false,
                message: "Invalid urgency value.",
            });
        }

        const priority = calculatePriority(impact, urgency);

        // Find active SLA policy for the calculated priority
        const slaPolicy = await prisma.sLAPolicy.findFirst({
            where: {
                priority,
                isActive: true,
            },
        });

        const dueAt = slaPolicy
            ? new Date(Date.now() + slaPolicy.resolutionTime * 60 * 60 * 1000)
            : null;

        const ticket = await prisma.$transaction(async (tx) => {
            const createdTicket = await tx.ticket.create({
                data: {
                    ticketNumber: generateTicketNumber(),
                    subject: subject.trim(),
                    description: description.trim(),
                    category,
                    impact,
                    urgency,
                    priority,
                    status: "OPEN",
                    createdById: req.user.userId,
                    slaPolicyId: slaPolicy?.id,
                    dueAt,
                },
            });

            await tx.notification.create({
                data: {
                    userId: req.user.userId,
                    ticketId: createdTicket.id,
                    title: "Ticket Created",
                    message: `Your ticket ${createdTicket.ticketNumber} has been submitted successfully.`,
                    type: "TICKET_CREATED",
                },
            });

            await tx.auditLog.create({
                data: {
                    userId: req.user.userId,
                    action: "CREATE",
                    entity: "TICKET",
                    entityId: createdTicket.id,
                    description: `Created ticket ${createdTicket.ticketNumber}`,
                },
            });

            return createdTicket;
        });

        return res.status(201).json({
            success: true,
            message: "Ticket created successfully.",
            ticket,
        });

    } catch (error) {
        console.error("Create ticket error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to create ticket.",
        });
    }
});

// --------------------------------------------------
// 2. GET TICKETS BASED ON USER ROLE
// GET /api/tickets
// --------------------------------------------------

router.get("/", async (req, res) => {
    try {
        const prisma = getPrisma(req);

        let where = {};

        if (req.user.role === "EMPLOYEE") {
            where.createdById = req.user.userId;
        }

        if (req.user.role === "TECHNICAL_ENGINEER") {
            where.assignedToId = req.user.userId;
        }

        const tickets = await prisma.ticket.findMany({
            where,
            include: {
                createdBy: {
                    select: {
                        id: true,
                        employeeId: true,
                        name: true,
                        email: true,
                        department: true,
                    },
                },
                assignedTo: {
                    select: {
                        id: true,
                        employeeId: true,
                        name: true,
                        email: true,
                    },
                },
                slaPolicy: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return res.status(200).json({
            success: true,
            count: tickets.length,
            tickets,
        });

    } catch (error) {
        console.error("Fetch tickets error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch tickets.",
        });
    }
});

// --------------------------------------------------
// 3. ADMIN ASSIGNS TICKET TO AN ENGINEER
// PATCH /api/tickets/:id/assign
// --------------------------------------------------

router.patch(
    "/:id/assign",
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = getPrisma(req);
            const { engineerId, remarks } = req.body;

            if (!engineerId) {
                return res.status(400).json({
                    success: false,
                    message: "Engineer ID is required.",
                });
            }

            const ticket = await prisma.ticket.findUnique({
                where: { id: req.params.id },
            });

            if (!ticket) {
                return res.status(404).json({
                    success: false,
                    message: "Ticket not found.",
                });
            }

            const engineer = await prisma.user.findUnique({
                where: { id: engineerId },
            });

            if (
                !engineer ||
                engineer.role !== "TECHNICAL_ENGINEER" ||
                !engineer.isActive
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid or inactive technical engineer.",
                });
            }

            if (["RESOLVED", "CLOSED"].includes(ticket.status)) {
                return res.status(400).json({
                    success: false,
                    message: "Resolved or closed tickets cannot be assigned.",
                });
            }

            const previousEngineerId = ticket.assignedToId;

            const result = await prisma.$transaction(async (tx) => {
                const updatedTicket = await tx.ticket.update({
                    where: { id: ticket.id },
                    data: {
                        assignedToId: engineer.id,
                        assignedAt: new Date(),
                        status: "ASSIGNED",
                    },
                });

                await tx.ticketAssignment.updateMany({
                    where: {
                        ticketId: ticket.id,
                        status: "ASSIGNED",
                    },
                    data: {
                        status: "REASSIGNED",
                    },
                });

                await tx.ticketAssignment.create({
                    data: {
                        ticketId: ticket.id,
                        engineerId: engineer.id,
                        assignedById: req.user.userId,
                        status: "ASSIGNED",
                        remarks: remarks || null,
                    },
                });

                await tx.notification.create({
                    data: {
                        userId: engineer.id,
                        ticketId: ticket.id,
                        title: "New Ticket Assigned",
                        message: `Ticket ${ticket.ticketNumber} has been assigned to you.`,
                        type: previousEngineerId
                            ? "TICKET_REASSIGNED"
                            : "TICKET_ASSIGNED",
                    },
                });

                if (previousEngineerId && previousEngineerId !== engineer.id) {
                    await tx.notification.create({
                        data: {
                            userId: previousEngineerId,
                            ticketId: ticket.id,
                            title: "Ticket Reassigned",
                            message: `Ticket ${ticket.ticketNumber} has been reassigned.`,
                            type: "TICKET_REASSIGNED",
                        },
                    });
                }

                await tx.auditLog.create({
                    data: {
                        userId: req.user.userId,
                        action: "ASSIGN",
                        entity: "TICKET",
                        entityId: ticket.id,
                        description: `Assigned ${ticket.ticketNumber} to ${engineer.name}`,
                    },
                });

                return updatedTicket;
            });

            return res.status(200).json({
                success: true,
                message: "Ticket assigned successfully.",
                ticket: result,
            });

        } catch (error) {
            console.error("Assign ticket error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to assign ticket.",
            });
        }
    }
);

// --------------------------------------------------
// 4. UPDATE TICKET STATUS
// PATCH /api/tickets/:id/status
// --------------------------------------------------

router.patch(
    "/:id/status",
    authorizeRoles("ADMIN", "TECHNICAL_ENGINEER"),
    async (req, res) => {
        try {
            const prisma = getPrisma(req);
            const { status, remarks } = req.body;

            const allowedStatuses = [
                "IN_PROGRESS",
                "ON_HOLD",
                "RESOLVED",
                "CLOSED",
            ];

            if (!allowedStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid ticket status.",
                });
            }

            const ticket = await prisma.ticket.findUnique({
                where: { id: req.params.id },
            });

            if (!ticket) {
                return res.status(404).json({
                    success: false,
                    message: "Ticket not found.",
                });
            }

            if (
                req.user.role === "TECHNICAL_ENGINEER" &&
                ticket.assignedToId !== req.user.userId
            ) {
                return res.status(403).json({
                    success: false,
                    message: "You can only update tickets assigned to you.",
                });
            }

            if (!ticket.assignedToId && status !== "CLOSED") {
                return res.status(400).json({
                    success: false,
                    message: "Assign the ticket before updating its status.",
                });
            }

            if (["RESOLVED", "CLOSED"].includes(ticket.status)) {
                return res.status(400).json({
                    success: false,
                    message: "This ticket is already resolved or closed.",
                });
            }

            const updatedTicket = await prisma.$transaction(async (tx) => {
                const updated = await tx.ticket.update({
                    where: { id: ticket.id },
                    data: {
                        status,
                        resolvedAt: status === "RESOLVED"
                            ? new Date()
                            : ticket.resolvedAt,
                        closedAt: status === "CLOSED"
                            ? new Date()
                            : ticket.closedAt,
                        closedById: status === "CLOSED"
                            ? req.user.userId
                            : ticket.closedById,
                    },
                });

                await tx.notification.create({
                    data: {
                        userId: ticket.createdById,
                        ticketId: ticket.id,
                        title: "Ticket Status Updated",
                        message: `${ticket.ticketNumber} status changed to ${status.replaceAll("_", " ")}.`,
                        type: status === "RESOLVED"
                            ? "TICKET_RESOLVED"
                            : status === "CLOSED"
                                ? "TICKET_CLOSED"
                                : "TICKET_UPDATED",
                    },
                });

                await tx.auditLog.create({
                    data: {
                        userId: req.user.userId,
                        action: "UPDATE_STATUS",
                        entity: "TICKET",
                        entityId: ticket.id,
                        description: `Changed ${ticket.ticketNumber} status to ${status}. ${remarks || ""}`,
                    },
                });

                if (status === "RESOLVED" || status === "CLOSED") {
                    await tx.ticketAssignment.updateMany({
                        where: {
                            ticketId: ticket.id,
                            status: {
                                in: ["ASSIGNED", "ACCEPTED"],
                            },
                        },
                        data: {
                            status: "COMPLETED",
                        },
                    });
                }

                return updated;
            });

            return res.status(200).json({
                success: true,
                message: "Ticket status updated successfully.",
                ticket: updatedTicket,
            });

        } catch (error) {
            console.error("Update ticket status error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to update ticket status.",
            });
        }
    }
);

// --------------------------------------------------
// 5. GET TICKET DETAILS AND ASSIGNMENT HISTORY
// GET /api/tickets/:id
// --------------------------------------------------

router.get("/:id", async (req, res) => {
    try {
        const prisma = getPrisma(req);

        const ticket = await prisma.ticket.findUnique({
            where: { id: req.params.id },
            include: {
                createdBy: {
                    select: {
                        id: true,
                        employeeId: true,
                        name: true,
                        email: true,
                        department: true,
                    },
                },
                assignedTo: {
                    select: {
                        id: true,
                        employeeId: true,
                        name: true,
                        email: true,
                    },
                },
                slaPolicy: true,
                assignments: {
                    include: {
                        engineer: {
                            select: {
                                name: true,
                                employeeId: true,
                            },
                        },
                        assignedBy: {
                            select: {
                                name: true,
                            },
                        },
                    },
                    orderBy: {
                        assignedAt: "desc",
                    },
                },
            },
        });

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found.",
            });
        }

        if (
            req.user.role === "EMPLOYEE" &&
            ticket.createdById !== req.user.userId
        ) {
            return res.status(403).json({
                success: false,
                message: "You cannot access this ticket.",
            });
        }

        if (
            req.user.role === "TECHNICAL_ENGINEER" &&
            ticket.assignedToId !== req.user.userId
        ) {
            return res.status(403).json({
                success: false,
                message: "You cannot access this ticket.",
            });
        }

        return res.status(200).json({
            success: true,
            ticket,
        });

    } catch (error) {
        console.error("Fetch ticket details error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch ticket details.",
        });
    }
});

export default router;
