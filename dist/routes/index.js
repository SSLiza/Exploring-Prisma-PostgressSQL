"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_1 = __importDefault(require("../services/user"));
const product_1 = __importDefault(require("../services/product"));
const order_1 = __importDefault(require("../services/order"));
const router = (0, express_1.Router)();
router.use("/users", user_1.default);
router.use("/products", product_1.default);
router.use("/orders", order_1.default);
exports.default = router;
