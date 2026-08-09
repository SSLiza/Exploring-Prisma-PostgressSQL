import { Router } from "express";
import userRouter from "../services/user";
import productRouter from "../services/product";
import orderRouter from "../services/order";

const router = Router();

router.use("/users", userRouter);
router.use("/products", productRouter);
router.use("/orders", orderRouter);

export default router;