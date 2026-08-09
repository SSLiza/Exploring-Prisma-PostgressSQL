"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = __importDefault(require("../lib/prisma"));
const router = (0, express_1.Router)();
// Create Product
router.post("/", async (req, res) => {
    try {
        const { title, description, price, image } = req.body;
        if (!title || price === undefined) {
            return res.status(400).json({
                success: false,
                message: "Title and price are required fields.",
            });
        }
        const data = await prisma_1.default.product.create({
            data: {
                title,
                description,
                price: Number(price),
                image,
            },
        });
        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            data,
        });
    }
    catch (error) {
        console.error("Error creating product:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to create product",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
// Get All Products
router.get("/", async (req, res) => {
    try {
        const products = await prisma_1.default.product.findMany({
            orderBy: { createdAt: "desc" },
        });
        return res.json({
            success: true,
            data: products,
        });
    }
    catch (error) {
        console.error("Error fetching products:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch products",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
// Get Product by ID
router.get("/:id", async (req, res) => {
    try {
        const id = String(req.params.id);
        const product = await prisma_1.default.product.findUnique({
            where: { id },
        });
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }
        return res.json({
            success: true,
            data: product,
        });
    }
    catch (error) {
        console.error("Error fetching product:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch product",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
// Update Product
router.patch("/:id", async (req, res) => {
    try {
        const id = String(req.params.id);
        const { title, description, price, image } = req.body;
        const existing = await prisma_1.default.product.findUnique({ where: { id } });
        if (!existing) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }
        const updated = await prisma_1.default.product.update({
            where: { id },
            data: {
                ...(title !== undefined && { title }),
                ...(description !== undefined && { description }),
                ...(price !== undefined && { price: Number(price) }),
                ...(image !== undefined && { image }),
            },
        });
        return res.json({
            success: true,
            message: "Product updated successfully",
            data: updated,
        });
    }
    catch (error) {
        console.error("Error updating product:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to update product",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
// Delete Product
router.delete("/:id", async (req, res) => {
    try {
        const id = String(req.params.id);
        const existing = await prisma_1.default.product.findUnique({ where: { id } });
        if (!existing) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }
        await prisma_1.default.product.delete({ where: { id } });
        return res.json({
            success: true,
            message: "Product deleted successfully",
        });
    }
    catch (error) {
        console.error("Error deleting product:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to delete product",
            error: error instanceof Error ? error.message : "Internal server error",
        });
    }
});
exports.default = router;
