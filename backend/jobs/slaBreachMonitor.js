
import cron from "node-cron";

export const startSlaBreachMonitor = (prisma) => {
    cron.schedule("* * * * *", async () => {
        try {
            // Ticket timestamps are stored as UTC timestamps without timezone.
            // Compare them with the current UTC time.
            const overdueTickets = await prisma.$queryRaw`
                SELECT
                    "id",
                    "ticketNumber",
                    "subject",
                    "createdById"
                FROM "Ticket"
                WHERE "dueAt" < (NOW() AT TIME ZONE 'UTC')
                AND "status" NOT IN ('RESOLVED', 'CLOSED', 'CANCELLED')
                AND "slaBreached" = false
            `;

            for (const ticket of overdueTickets) {
                await prisma.$transaction(async (tx) => {

                    // Atomically mark the ticket as breached using UTC.
                    const updated = await tx.$executeRaw`
                        UPDATE "Ticket"
                        SET
                            "slaBreached" = true,
                            "slaBreachedAt" = (NOW() AT TIME ZONE 'UTC'),
                            "updatedAt" = (NOW() AT TIME ZONE 'UTC')
                        WHERE "id" = ${ticket.id}
                        AND "dueAt" < (NOW() AT TIME ZONE 'UTC')
                        AND "slaBreached" = false
                        AND "status" NOT IN ('RESOLVED', 'CLOSED', 'CANCELLED')
                    `;

                    if (updated === 0) {
                        return;
                    }

                    // Find active Admins.
                    const admins = await tx.user.findMany({
                        where: {
                            role: "ADMIN",
                            isActive: true,
                        },
                        select: {
                            id: true,
                        },
                    });

                    const notifications = admins.map((admin) => ({
                        userId: admin.id,
                        ticketId: ticket.id,
                        title: "SLA Breached",
                        message: `Ticket ${ticket.ticketNumber} (${ticket.subject}) has exceeded its resolution deadline.`,
                        type: "SLA_BREACHED",
                    }));

                    // Notify the Employee who created the ticket.
                    notifications.push({
                        userId: ticket.createdById,
                        ticketId: ticket.id,
                        title: "Ticket Resolution Deadline Exceeded",
                        message: `Your ticket ${ticket.ticketNumber} (${ticket.subject}) has exceeded its resolution deadline. The IT team has been notified.`,
                        type: "SLA_BREACHED",
                    });

                    await tx.notification.createMany({
                        data: notifications,
                    });

                    await tx.auditLog.create({
                        data: {
                            action: "SLA_BREACHED",
                            entity: "TICKET",
                            entityId: ticket.id,
                            description: `SLA deadline breached for ${ticket.ticketNumber}. Admin and Employee notified.`,
                        },
                    });
                });

                console.log(
                    `SLA breach processed: ${ticket.ticketNumber}`
                );
            }

        } catch (error) {
            console.error("SLA monitoring error:", error);
        }
    });

    console.log(
        "SLA breach monitoring started. Checking every minute."
    );
};
