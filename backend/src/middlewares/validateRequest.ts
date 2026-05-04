import { Request, Response, NextFunction } from "express";
import { sendErrorResponse } from "../utils/apiResponse";

export function validateOrderRequest(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const { items, customer } = req.body;

  if (!items || items.length === 0) {
    return sendErrorResponse(res, "ITEMS_REQUIRED", 400);
  }

  for (const item of items) {
    if (!item.quantity || item.quantity <= 0) {
      return sendErrorResponse(res, "INVALID_QUANTITY", 400);
    }
  }

  if (!customer?.name || !customer?.email) {
    return sendErrorResponse(res, "INVALID_CUSTOMER", 400);
  }

  next();
}
