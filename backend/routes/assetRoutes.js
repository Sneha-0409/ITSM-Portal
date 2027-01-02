
import express from "express";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/assets/my-assets
router.get("/my-assets", authenticateToken, async (req, res) => {
    try {
        const prisma = req.app.locals.prisma;

        // Get authenticated employee's database ID
        const userId = req.user.userId;

        // Fetch only assets assigned to this employee
        const employeeAssets = await prisma.asset.findMany({
            where: {
                assignedToId: userId
            },
            orderBy: {
                assignedDate: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            message: "Assets fetched successfully",
            assets: employeeAssets
        });

    } catch (error) {
        console.error("Fetch employee assets error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch assets"
        });
    }
});


// GET /api/assets/:assetTag
router.get("/:assetTag", authenticateToken, async (req, res) => {
    try {
        const prisma = req.app.locals.prisma;
        const userId = req.user.userId;
        const { assetTag } = req.params;

        // Find asset belonging to the logged-in employee
        const asset = await prisma.asset.findFirst({
            where: {
                assetTag: assetTag,
                assignedToId: userId
            }
        });

        if (!asset) {
            return res.status(404).json({
                success: false,
                message: "Asset not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Asset details fetched successfully",
            asset
        });

    } catch (error) {
        console.error("Fetch asset details error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch asset details"
        });
    }
});


export default router;
