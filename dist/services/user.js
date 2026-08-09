"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = __importDefault(require("../lib/prisma"));
const router = (0, express_1.Router)();
// Create User
router.post("/", async (req, res) => {
    try {
        const { name, username, email, password, role, avatar } = req.body;
        if (!name || !username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, username, email, and password are required.",
            });
        }
        const existingEmail = await prisma_1.default.user.findUnique({ where: { email } });
        if (existingEmail) {
            return res.status(409).json({
                success: false,
                message: "A user with this email already exists.",
            });
        }
        const existingUsername = await prisma_1.default.user.findUnique({ where: { username } });
        if (existingUsername) {
            return res.status(409).json({
                success: false,
                message: "A user with this username already exists.",
            });
        }
        const user = await prisma_1.default.user.create({
            data: {
                name,
                username,
                email,
                password,
                role: role || "USER",
                avatar,
            },
            select: {
                id: true,
                name: true,
                username: true,
                email: true,
                role: true,
                avatar: true,
            },
        });
        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user,
        });
    }
    catch (error) {
        console.error("Error creating user:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to create user",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
// Get All Users
router.get("/", async (req, res) => {
    try {
        const users = await prisma_1.default.user.findMany({
            select: {
                id: true,
                name: true,
                username: true,
                email: true,
                role: true,
                avatar: true,
                _count: {
                    select: { orders: true },
                },
            },
        });
        return res.json({
            success: true,
            data: users,
        });
    }
    catch (error) {
        console.error("Error fetching users:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch users",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
// Get User by ID
router.get("/:id", async (req, res) => {
    try {
        const id = String(req.params.id);
        const user = await prisma_1.default.user.findUnique({
            where: { id },
            select: {
                id: true,
                name: true,
                username: true,
                email: true,
                role: true,
                avatar: true,
                orders: {
                    include: {
                        product: true,
                    },
                },
            },
        });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        return res.json({
            success: true,
            data: user,
        });
    }
    catch (error) {
        console.error("Error fetching user:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch user",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
// Update User
router.patch("/:id", async (req, res) => {
    try {
        const id = String(req.params.id);
        const { name, username, email, password, role, avatar } = req.body;
        const existing = await prisma_1.default.user.findUnique({ where: { id } });
        if (!existing) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        const updated = await prisma_1.default.user.update({
            where: { id },
            data: {
                ...(name !== undefined && { name }),
                ...(username !== undefined && { username }),
                ...(email !== undefined && { email }),
                ...(password !== undefined && { password }),
                ...(role !== undefined && { role }),
                ...(avatar !== undefined && { avatar }),
            },
            select: {
                id: true,
                name: true,
                username: true,
                email: true,
                role: true,
                avatar: true,
            },
        });
        return res.json({
            success: true,
            message: "User updated successfully",
            data: updated,
        });
    }
    catch (error) {
        console.error("Error updating user:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to update user",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
// Delete User
router.delete("/:id", async (req, res) => {
    try {
        const id = String(req.params.id);
        const existing = await prisma_1.default.user.findUnique({ where: { id } });
        if (!existing) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        await prisma_1.default.user.delete({ where: { id } });
        return res.json({
            success: true,
            message: "User deleted successfully",
        });
    }
    catch (error) {
        console.error("Error deleting user:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to delete user",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
exports.default = router;
