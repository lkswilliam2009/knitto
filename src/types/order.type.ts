export interface OrderPayload {
  customerId: number;
  customerName: string;
  items: { name: string; qty: number }[];
}