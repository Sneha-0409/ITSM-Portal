import express from "express";
import {
    authenticateToken,
    authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticateToken);

router.get("/", authorizeRoles("ADMIN"), async (req, res) => {
    try {
        const prisma = req.app.locals.prisma;

        const policies = await prisma.sLAPolicy.findMany({
            where: { isActive: true },
            orderBy: { resolutionTime: "asc" },
        });

        res.status(200).json({
            success: true,
            count: policies.length,
            policies,
        });

    } catch (error) {
        console.error("Fetch SLA policies error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch SLA policies.",
        });
    }
});

export default router;