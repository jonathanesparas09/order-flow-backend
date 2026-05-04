import { OrderRequest, OrderResponse } from "../models/types";
import config from "config";

const PRICES = config.get<Record<string, number>>("prices");
const MAX_TOTAL = config.get<number>("maxTotal");

export function processOrder(req: OrderRequest): OrderResponse {
  const orderId = `ord_${Date.now()}`;

  const enrichedItems = req.items.map((item) => {
    return {
      ...item,
      price: PRICES[item.id] || 0,
      total: (PRICES[item.id] || 0) * item.quantity,
    };
  });

  const hasExceededQty = enrichedItems.some(
    (item) => item.quantity > MAX_TOTAL,
  );

  const hasUnknownItems = enrichedItems.some((item) => !PRICES[item.id]);

  if (hasUnknownItems) {
    return {
      orderId,
      status: "REJECTED",
      reason: "UNKNOWN_ITEMS",
    };
  }

  if (hasExceededQty) {
    return {
      orderId,
      status: "REJECTED",
      reason: "ORDER_TOTAL_TOO_HIGH",
    };
  }

  const total = enrichedItems.reduce((sum, item) => sum + item.total, 0);

  return {
    orderId,
    status: "CONFIRMED",
    total,
  };
}
