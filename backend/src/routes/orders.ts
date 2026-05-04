import { Router } from "express";
import { createOrder } from "../controllers/orders";
import { validateOrderRequest } from "../middlewares/validateRequest";

const router = Router();

router.post("/", validateOrderRequest, createOrder);

export default router;
