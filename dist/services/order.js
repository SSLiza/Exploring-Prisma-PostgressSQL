"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = __importDefault(require("../lib/prisma"));
const router = (0, express_1.Router)();
// Create Order
router.post("/", async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;
        if (!userId || !productId || !quantity || quantity <= 0) {
            return res.status(400).json({
                success: false,
                message: "Valid userId, productId, and quantity (> 0) are required.",
            });
        }
        // Check user exists
        const user = await prisma_1.default.user.findUnique({ where: { id: userId } });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        // Check product exists
        const product = await prisma_1.default.product.findUnique({ where: { id: productId } });
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }
        const order = await prisma_1.default.orders.create({
            data: {
                userId,
                productId,
                quantity: Number(quantity),
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                product: true,
            },
        });
        return res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: order,
        });
    }
    catch (error) {
        console.error("Error creating order:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to create order",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
// Get All Orders
router.get("/", async (req, res) => {
    try {
        const orders = await prisma_1.default.orders.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                product: true,
            },
            orderBy: { createdAt: "desc" },
        });
        return res.json({
            success: true,
            data: orders,
        });
    }
    catch (error) {
        console.error("Error fetching orders:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch orders",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
// Get Order by ID
router.get("/:id", async (req, res) => {
    try {
        const id = String(req.params.id);
        const order = await prisma_1.default.orders.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                product: true,
            },
        });
        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }
        return res.json({
            success: true,
            data: order,
        });
    }
    catch (error) {
        console.error("Error fetching order:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch order",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
// Get Orders for a specific User
router.get("/user/:userId", async (req, res) => {
    try {
        const userId = String(req.params.userId);
        const orders = await prisma_1.default.orders.findMany({
            where: { userId },
            include: {
                product: true,
            },
            orderBy: { createdAt: "desc" },
        });
        return res.json({
            success: true,
            data: orders,
        });
    }
    catch (error) {
        console.error("Error fetching user orders:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch user orders",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
// Delete Order
router.delete("/:id", async (req, res) => {
    try {
        const id = String(req.params.id);
        const existing = await prisma_1.default.orders.findUnique({ where: { id } });
        if (!existing) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }
        await prisma_1.default.orders.delete({ where: { id } });
        return res.json({
            success: true,
            message: "Order deleted successfully",
        });
    }
    catch (error) {
        console.error("Error deleting order:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to delete order",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
exports.default = router;
