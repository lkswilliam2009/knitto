const customerLock = new Map<string, boolean>();
export function lockCustomer(customerId: string) {
  if (customerLock.get(customerId)) {
    throw new Error("Request customer masih diproses");
  }
  customerLock.set(customerId, true);
}

export function unlockCustomer(customerId: string) {
  customerLock.delete(customerId);
}