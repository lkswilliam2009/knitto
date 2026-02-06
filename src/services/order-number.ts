import fs from "fs/promises";
import path from "path";

const COUNTER_FILE = path.join("database", "order-counter.json");

async function readCounter() {
  try {
    const data = await fs.readFile(COUNTER_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return {};
  }
}

async function writeCounter(counter: any) {
  await fs.writeFile(COUNTER_FILE, JSON.stringify(counter, null, 2));
}

export async function generateOrderNumber(customerId: number) {
  console.log(customerId);
  const date = new Date();
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yy = String(date.getFullYear()).slice(-2);
  const dateKey = `${dd}${mm}${yy}`;

  const counter = await readCounter();
  const key = `${customerId}-${dateKey}`;

  counter[key] = (counter[key] || 0) + 1;

  await writeCounter(counter);

  const running = String(counter[key]).padStart(5, "0");
  return `ORDER-${customerId}-${dateKey}-${running}`;
}