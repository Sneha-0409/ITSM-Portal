
import express from "express";

import {
    authenticateToken,
    authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();


// POST /api/assets
// Admin creates a new asset and assigns it to an employee

router.post(
    "/",
    authenticateToken,
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;

            const {
                assetTag,
                name,
                serialNumber,
                assignedDate,
                status,
                assignedToId
            } = req.body;

            // Validate required fields
            if (
                !assetTag?.trim() ||
                !name?.trim() ||
                !serialNumber?.trim() ||
                !assignedDate ||
                !assignedToId
            ) {
                return res.status(400).json({
                    success: false,
                    message: "All required asset fields must be provided."
                });
            }

            // Validate asset status
            const validStatuses = [
                "ACTIVE",
                "UNDER_MAINTENANCE"
            ];

            const assetStatus = status || "ACTIVE";

            if (!validStatuses.includes(assetStatus)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid asset status."
                });
            }

            // Validate assignment date
            const parsedDate = new Date(assignedDate);

            if (Number.isNaN(parsedDate.getTime())) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid assignment date."
                });
            }

            // Verify that the assigned user is an active employee
            const employee = await prisma.user.findFirst({
                where: {
                    id: assignedToId,
                    role: "EMPLOYEE",
                    isActive: true
                }
            });

            if (!employee) {
                return res.status(404).json({
                    success: false,
                    message: "Active employee not found."
                });
            }

            // Create and assign asset
            const asset = await prisma.asset.create({
                data: {
                    assetTag: assetTag.trim(),
                    name: name.trim(),
                    serialNumber: serialNumber.trim(),
                    assignedDate: parsedDate,
                    status: assetStatus,
                    assignedToId
                }
            });

            return res.status(201).json({
                success: true,
                message: "Asset created and assigned successfully.",
                asset
            });

        } catch (error) {
            console.error("Create and assign asset error:", error);

            if (error.code === "P2002") {
                return res.status(409).json({
                    success: false,
                    message: "Asset tag or serial number already exists."
                });
            }

            return res.status(500).json({
                success: false,
                message: "Unable to create and assign asset."
            });
        }
    }
);

// PATCH /api/assets/:id
// Admin updates an existing asset

router.patch(
    "/:id",
    authenticateToken,
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;
            const { id } = req.params;

            const {
                assetTag,
                name,
                serialNumber,
                assignedDate,
                status
            } = req.body;

            const existingAsset = await prisma.asset.findUnique({
                where: { id }
            });

            if (!existingAsset) {
                return res.status(404).json({
                    success: false,
                    message: "Asset not found."
                });
            }

            const validStatuses = [
                "ACTIVE",
                "UNDER_MAINTENANCE"
            ];

            if (status && !validStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid asset status."
                });
            }

            if (assignedDate && Number.isNaN(new Date(assignedDate).getTime())) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid assignment date."
                });
            }

            const updatedAsset = await prisma.asset.update({
                where: { id },
                data: {
                    ...(assetTag !== undefined && { assetTag: assetTag.trim() }),
                    ...(name !== undefined && { name: name.trim() }),
                    ...(serialNumber !== undefined && {
                        serialNumber: serialNumber.trim()
                    }),
                    ...(assignedDate && {
                        assignedDate: new Date(assignedDate)
                    }),
                    ...(status && { status })
                }
            });

            return res.status(200).json({
                success: true,
                message: "Asset updated successfully.",
                asset: updatedAsset
            });

        } catch (error) {
            console.error("Update asset error:", error);

            if (error.code === "P2002") {
                return res.status(409).json({
                    success: false,
                    message: "Asset tag or serial number already exists."
                });
            }

            return res.status(500).json({
                success: false,
                message: "Unable to update asset."
            });
        }
    }
);

// DELETE /api/assets/:id
// Admin deletes an asset

router.delete(
    "/:id",
    authenticateToken,
    authorizeRoles("ADMIN"),
    async (req, res) => {
        try {
            const prisma = req.app.locals.prisma;
            const { id } = req.params;

            // Check whether the asset exists
            const existingAsset = await prisma.asset.findUnique({
                where: { id }
            });

            if (!existingAsset) {
                return res.status(404).json({
                    success: false,
                    message: "Asset not found."
                });
            }

            // Delete the asset
            await prisma.asset.delete({
                where: { id }
            });

            return res.status(200).json({
                success: true,
                message: "Asset deleted successfully."
            });

        } catch (error) {
            console.error("Delete asset error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to delete asset."
            });
        }
    }
);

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
