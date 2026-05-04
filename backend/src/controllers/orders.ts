import { Request, Response } from "express";
import { processOrder } from "../services/orderService";
import { sendSuccessResponse, sendErrorResponse } from "../utils/apiResponse";

export const createOrder = (req: Request, res: Response) => {
  try {
    const result = processOrder(req.body);

    if (result.status === "REJECTED") {
      return sendErrorResponse(
        res,
        result.reason || "ORDER_REJECTED",
        400,
        result.orderId,
      );
    }

    return sendSuccessResponse(res, result, 201);
  } catch (error) {
    return sendErrorResponse(res, "INTERNAL_ERROR", 500);
  }
};
