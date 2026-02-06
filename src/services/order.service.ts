import path from "path";
import { delay } from "../utils/delay";
import { writeFileWithRetry } from "../utils/file";
import { lockCustomer, unlockCustomer } from "./lock.service";
import { generateOrderNumber } from "./order-number";
import { OrderPayload } from "../types/order.type";

export async function processOrder(payload: OrderPayload) {
  const { customerId } = payload;

  lockCustomer(String(customerId));

  try {
    await delay(3000);

    const orderNumber = await generateOrderNumber(customerId);

    const orderData = {
      orderNumber,
      status: "Menunggu diproses",
      createdAt: new Date().toISOString(),
      ...payload
    };

    const filePath = path.join(
      "database",
      "customer-order",
      `${orderNumber}.json`
    );

    await writeFileWithRetry(filePath, orderData);

    return {
      success: true,
      orderNumber
    };
  } finally {
    unlockCustomer(String(customerId));
  }
}