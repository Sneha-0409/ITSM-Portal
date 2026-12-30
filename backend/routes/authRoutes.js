import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

// POST /api/auth/login
router.post("/login", async (req, res) => {
    try {
        const { employeeId, password } = req.body;

        // Validate input
        if (!employeeId || !password) {
            return res.status(400).json({
                success: false,
                message: "Employee ID and password are required",
            });
        }

        const prisma = req.app.locals.prisma;

        const portalSettings = await prisma.portalSettings.findUnique({
            where: { id: 1 }
        });

        const maxLoginAttempts = portalSettings?.maxLoginAttempts ?? 5;
        const sessionTimeout = portalSettings?.sessionTimeout ?? 30;

        console.log("Session Timeout from Database:", sessionTimeout);

        // Find user in PostgreSQL
        const user = await prisma.user.findFirst({
            where: {
                OR: [
                    { employeeId: employeeId.trim() },
                    { email: employeeId.trim().toLowerCase() },
                ],
            },
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid Employee ID or password",
            });
        }

        if (user.lockedUntil && user.lockedUntil > new Date()) {
            return res.status(423).json({
                success: false,
                message: "Your account is temporarily locked. Please try again later.",
            });
        }

        if (user.lockedUntil && user.lockedUntil <= new Date()) {
            await prisma.user.update({
                where: { id: user.id },
                data: {
                    failedLoginAttempts: 0,
                    lockedUntil: null,
                },
            });
        }

        // Check account status
        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                message: "Your account is disabled. Contact the administrator.",
            });
        }

        // Verify password
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            const failedAttempts = user.failedLoginAttempts + 1;

            const isLocked = failedAttempts >= maxLoginAttempts;

            await prisma.user.update({
                where: { id: user.id },
                data: {
                    failedLoginAttempts: failedAttempts,
                    lockedUntil: isLocked
                        ? new Date(Date.now() + 15 * 60 * 1000)
                        : null,
                },
            });

            return res.status(isLocked ? 423 : 401).json({
                success: false,
                message: isLocked
                    ? "Too many failed login attempts. Your account is locked for 15 minutes."
                    : "Invalid Employee ID or password",
            });
        }

        await prisma.user.update({
            where: { id: user.id },
            data: {
                failedLoginAttempts: 0,
                lockedUntil: null,
            },
        });

        // Generate JWT
        const token = jwt.sign(
            {
                userId: user.id,
                employeeId: user.employeeId,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: `${sessionTimeout}m`,
            }
        );

        // Update last login
        await prisma.user.update({
            where: { id: user.id },
            data: { lastLogin: new Date() },
        });

        // Send response without password
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user.id,
                employeeId: user.employeeId,
                name: user.name,
                email: user.email,
                designation: user.designation,
                department: user.department,
                role: user.role,
            },
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
});

export default router;