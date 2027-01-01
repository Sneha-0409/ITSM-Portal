
import express from "express";
import {
    authenticateToken,
    authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

const getPrisma = (req) => req.app.locals.prisma;

// Generate a readable ticket number
const generateTicketNumber = async (tx) => {
    const year = new Date().getFullYear();
    const prefix = `NCL-${year}-`;

    // Lock ticket numbering for this year
    await tx.$queryRaw`
    SELECT 'locked'::text
    FROM (
        SELECT pg_advisory_xact_lock(481516, ${year})
    ) AS lock_result
`;

    const tickets = await tx.ticket.findMany({
        where: {
            ticketNumber: {
                startsWith: prefix
            }
        },
        select: {
            ticketNumber: true
        }
    });

    const lastNumber = tickets.reduce((max, ticket) => {
        const number = Number(
            ticket.ticketNumber.slice(prefix.length)
        );

        return Number.isInteger(number)
            ? Math.max(max, number)
            : max;
    }, 0);

    return `${prefix}${String(lastNumber + 1).padStart(3, '0')}`;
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

        const {
            subject,
            description,
            category,
            priority
        } = req.body;

        // Validate required fields.
        if (!subject?.trim() || !description?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Subject and description are required."
            });
        }

        // Convert frontend category values to database enum values.
        const categoryMap = {
            HARDWARE: "HARDWARE",
            SOFTWARE: "SOFTWARE",
            OTHERS: "OTHERS"
        };

        const dbCategory = categoryMap[category];

        if (!dbCategory) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket category."
            });
        }

        // Convert frontend priority values to database enum values.
        const priorityMap = {
            LOW: "LOW",
            MEDIUM: "MEDIUM",
            CRITICAL: "CRITICAL"
        };

        const dbPriority = priorityMap[priority];

        if (!dbPriority) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket priority."
            });
        }

        // Set impact and urgency based on the priority selected
        // in the existing frontend form.
        const priorityDefaults = {
            LOW: {
                impact: "LOW",
                urgency: "LOW"
            },
            MEDIUM: {
                impact: "MEDIUM",
                urgency: "MEDIUM"
            },
            CRITICAL: {
                impact: "HIGH",
                urgency: "HIGH"
            }
        };

        const { impact, urgency } = priorityDefaults[dbPriority];

        // Find the active SLA policy for the selected priority.
        const slaPolicy = await prisma.sLAPolicy.findFirst({
            where: {
                priority: dbPriority,
                isActive: true
            }
        });

        const dueAt = slaPolicy
            ? new Date(
                Date.now() +
                slaPolicy.resolutionTime * 60 * 60 * 1000
            )
            : null;

        const ticket = await prisma.$transaction(async (tx) => {
            const createdTicket = await tx.ticket.create({
                data: {
                    ticketNumber: await generateTicketNumber(tx),
                    subject: subject.trim(),
                    description: description.trim(),
                    category: dbCategory,
                    impact,
                    urgency,
                    priority: dbPriority,
                    status: "OPEN",
                    createdById: req.user.userId,
                    slaPolicyId: slaPolicy?.id,
                    dueAt
                }
            });

            await tx.notification.create({
                data: {
                    userId: req.user.userId,
                    ticketId: createdTicket.id,
                    title: "Ticket Created",
                    message: `Your ticket ${createdTicket.ticketNumber} has been submitted successfully.`,
                    type: "TICKET_CREATED"
                }
            });

            await tx.auditLog.create({
                data: {
                    userId: req.user.userId,
                    action: "CREATE",
                    entity: "TICKET",
                    entityId: createdTicket.id,
                    description: `Created ticket ${createdTicket.ticketNumber}`
                }
            });

            return createdTicket;
        });

        return res.status(201).json({
            success: true,
            message: "Ticket created successfully.",
            ticket
        });

    } catch (error) {
        console.error("Create ticket error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to create ticket."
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
                        phone: true,
                    },
                },
                slaPolicy: true,

                assignments: {
                    include: {
                        engineer: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true
                            }
                        },
                        assignedBy: {
                            select: {
                                name: true
                            }
                        }
                    },
                    orderBy: {
                        assignedAt: "desc"
                    }
                }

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
                        status: "IN_PROGRESS",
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

            // Engineers submit resolutions for employee confirmation.
            const allowedStatuses =
                req.user.role === "TECHNICAL_ENGINEER"
                    ? ["AWAITING_CONFIRMATION"]
                    : ["IN_PROGRESS"];

            if (!allowedStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid ticket status."
                });
            }

            // A resolution note is mandatory.
            if (
                status === "AWAITING_CONFIRMATION" &&
                (!remarks || !remarks.trim())
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Resolution remarks are required."
                });
            }

            const ticket = await prisma.ticket.findUnique({
                where: { id: req.params.id }
            });

            if (!ticket) {
                return res.status(404).json({
                    success: false,
                    message: "Ticket not found."
                });
            }

            // Engineers can only update their assigned tickets.
            if (
                req.user.role === "TECHNICAL_ENGINEER" &&
                ticket.assignedToId !== req.user.userId
            ) {
                return res.status(403).json({
                    success: false,
                    message: "You can only update tickets assigned to you."
                });
            }

            if (!ticket.assignedToId) {
                return res.status(400).json({
                    success: false,
                    message: "Assign the ticket before updating its status."
                });
            }

            if (
                ["AWAITING_CONFIRMATION", "RESOLVED", "CLOSED"].includes(
                    ticket.status
                )
            ) {
                return res.status(400).json({
                    success: false,
                    message: "This ticket is already awaiting confirmation or closed."
                });
            }

            const updatedTicket = await prisma.$transaction(async (tx) => {
                const updated = await tx.ticket.update({
                    where: { id: ticket.id },
                    data: {
                        status,
                        resolvedAt:
                            status === "AWAITING_CONFIRMATION"
                                ? new Date()
                                : ticket.resolvedAt
                    }
                });

                await tx.notification.create({
                    data: {
                        userId: ticket.createdById,
                        ticketId: ticket.id,
                        title:
                            status === "AWAITING_CONFIRMATION"
                                ? "Ticket Awaiting Confirmation"
                                : "Ticket Status Updated",
                        message:
                            status === "AWAITING_CONFIRMATION"
                                ? `Ticket ${ticket.ticketNumber} has been marked as resolved. Please verify the resolution.`
                                : `${ticket.ticketNumber} status changed to ${status.replaceAll("_", " ")}.`,
                        type:
                            status === "AWAITING_CONFIRMATION"
                                ? "TICKET_RESOLVED"
                                : "TICKET_UPDATED"
                    }
                });

                await tx.auditLog.create({
                    data: {
                        userId: req.user.userId,
                        action: "UPDATE_STATUS",
                        entity: "TICKET",
                        entityId: ticket.id,
                        description:
                            status === "AWAITING_CONFIRMATION"
                                ? `Ticket marked as awaiting employee confirmation. Resolution: ${remarks.trim()}`
                                : `Changed ${ticket.ticketNumber} status to ${status}. ${remarks || ""}`
                    }
                });

                return updated;
            });

            return res.status(200).json({
                success: true,
                message: "Ticket status updated successfully.",
                ticket: updatedTicket
            });

        } catch (error) {
            console.error("Update ticket status error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to update ticket status."
            });
        }
    }
);


// --------------------------------------------------
// 5. EMPLOYEE CONFIRMS TICKET RESOLUTION
// PATCH /api/tickets/:id/confirm
// --------------------------------------------------

router.patch(
    "/:id/confirm",
    authorizeRoles("EMPLOYEE"),
    async (req, res) => {
        try {
            const prisma = getPrisma(req);

            const ticket = await prisma.ticket.findUnique({
                where: { id: req.params.id }
            });

            if (!ticket) {
                return res.status(404).json({
                    success: false,
                    message: "Ticket not found."
                });
            }

            if (ticket.createdById !== req.user.userId) {
                return res.status(403).json({
                    success: false,
                    message: "You cannot confirm another employee's ticket."
                });
            }

            if (ticket.status !== "AWAITING_CONFIRMATION") {
                return res.status(400).json({
                    success: false,
                    message: "This ticket is not awaiting confirmation."
                });
            }

            const updatedTicket = await prisma.$transaction(async (tx) => {
                const updated = await tx.ticket.update({
                    where: { id: ticket.id },
                    data: {
                        status: "CLOSED",
                        closedAt: new Date(),
                        closedById: req.user.userId
                    }
                });

                await tx.notification.create({
                    data: {
                        userId: ticket.assignedToId,
                        ticketId: ticket.id,
                        title: "Ticket Closed",
                        message: `Employee confirmed the resolution of ticket ${ticket.ticketNumber}.`,
                        type: "TICKET_CLOSED"
                    }
                });

                await tx.auditLog.create({
                    data: {
                        userId: req.user.userId,
                        action: "UPDATE_STATUS",
                        entity: "TICKET",
                        entityId: ticket.id,
                        description: "Employee confirmed that the issue has been resolved. Ticket closed."
                    }
                });

                return updated;
            });

            return res.status(200).json({
                success: true,
                message: "Ticket confirmed and closed successfully.",
                ticket: updatedTicket
            });

        } catch (error) {
            console.error("Confirm ticket error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to confirm ticket resolution."
            });
        }
    }
);


// --------------------------------------------------
// 6. EMPLOYEE REOPENS A TICKET
// PATCH /api/tickets/:id/reopen
// --------------------------------------------------

router.patch(
    "/:id/reopen",
    authorizeRoles("EMPLOYEE"),
    async (req, res) => {
        try {
            const prisma = getPrisma(req);
            const { reason } = req.body;

            if (!reason || !reason.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "A reopening reason is required."
                });
            }

            const ticket = await prisma.ticket.findUnique({
                where: { id: req.params.id }
            });

            if (!ticket) {
                return res.status(404).json({
                    success: false,
                    message: "Ticket not found."
                });
            }

            if (ticket.createdById !== req.user.userId) {
                return res.status(403).json({
                    success: false,
                    message: "You cannot reopen another employee's ticket."
                });
            }

            if (ticket.status !== "AWAITING_CONFIRMATION") {
                return res.status(400).json({
                    success: false,
                    message: "Only tickets awaiting confirmation can be reopened."
                });
            }

            const previousEngineerId = ticket.assignedToId;

            const updatedTicket = await prisma.$transaction(async (tx) => {
                const updated = await tx.ticket.update({
                    where: { id: ticket.id },
                    data: {
                        status: "REOPENED",
                        assignedToId: null,
                        assignedAt: null,
                        resolvedAt: null
                    }
                });

                await tx.ticketAssignment.updateMany({
                    where: {
                        ticketId: ticket.id,
                        status: {
                            in: ["ASSIGNED", "ACCEPTED"]
                        }
                    },
                    data: {
                        status: "REASSIGNED"
                    }
                });

                if (previousEngineerId) {
                    await tx.notification.create({
                        data: {
                            userId: previousEngineerId,
                            ticketId: ticket.id,
                            title: "Ticket Reopened",
                            message: `Ticket ${ticket.ticketNumber} has been reopened by the employee. Reason: ${reason.trim()}`,
                            type: "TICKET_UPDATED"
                        }
                    });
                }

                await tx.notification.create({
                    data: {
                        userId: ticket.createdById,
                        ticketId: ticket.id,
                        title: "Ticket Reopened",
                        message: `Your ticket ${ticket.ticketNumber} has been reopened successfully.`,
                        type: "TICKET_UPDATED"
                    }
                });

                await tx.auditLog.create({
                    data: {
                        userId: req.user.userId,
                        action: "UPDATE_STATUS",
                        entity: "TICKET",
                        entityId: ticket.id,
                        description: `Employee reopened the ticket. Reason: ${reason.trim()}`
                    }
                });

                return updated;
            });

            return res.status(200).json({
                success: true,
                message: "Ticket reopened successfully.",
                ticket: updatedTicket
            });

        } catch (error) {
            console.error("Reopen ticket error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to reopen ticket."
            });
        }
    }
);
// --------------------------------------------------
// 7. EMPLOYEE CANCELS A TICKET
// PATCH /api/tickets/:id/cancel
// --------------------------------------------------

router.patch(
    "/:id/cancel",
    authorizeRoles("EMPLOYEE"),
    async (req, res) => {
        try {
            const prisma = getPrisma(req);

            const ticket = await prisma.ticket.findUnique({
                where: { id: req.params.id }
            });

            if (!ticket) {
                return res.status(404).json({
                    success: false,
                    message: "Ticket not found."
                });
            }

            if (ticket.createdById !== req.user.userId) {
                return res.status(403).json({
                    success: false,
                    message: "You cannot cancel another employee's ticket."
                });
            }

            const cancellableStatuses = [
                "OPEN",
                "IN_PROGRESS",
                "REOPENED"
            ];

            if (!cancellableStatuses.includes(ticket.status)) {
                return res.status(400).json({
                    success: false,
                    message: "This ticket cannot be cancelled."
                });
            }

            const updatedTicket = await prisma.$transaction(async (tx) => {
                const updated = await tx.ticket.update({
                    where: { id: ticket.id },
                    data: {
                        status: "CANCELLED",
                        assignedToId: null,
                        assignedAt: null
                    }
                });

                await tx.auditLog.create({
                    data: {
                        userId: req.user.userId,
                        action: "UPDATE_STATUS",
                        entity: "TICKET",
                        entityId: ticket.id,
                        description: `Employee cancelled ticket ${ticket.ticketNumber}.`
                    }
                });

                return updated;
            });

            return res.status(200).json({
                success: true,
                message: "Ticket cancelled successfully.",
                ticket: updatedTicket
            });

        } catch (error) {
            console.error("Cancel ticket error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to cancel ticket."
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
                        phone: true,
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

        const activity = await prisma.auditLog.findMany({
            where: {
                entity: "TICKET",
                entityId: ticket.id
            },
            orderBy: {
                createdAt: "asc"
            }
        });

        return res.status(200).json({
            success: true,
            ticket,
            activity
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
