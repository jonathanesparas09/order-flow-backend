export interface Item {
  id: string;
  quantity: number;
}

export interface Customer {
  name: string;
  email: string;
}

export interface OrderRequest {
  items: Item[];
  customer: Customer;
}

export type OrderStatus = "CONFIRMED" | "REJECTED";

export interface OrderResponse {
  orderId?: string;
  status: OrderStatus;
  total?: number;
  reason?: string;
}
