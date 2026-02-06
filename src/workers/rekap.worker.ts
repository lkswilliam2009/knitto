import fs from "fs/promises";
import path from "path";

const SOURCE = path.join(process.cwd(), "database", "delivered-order");
const TARGET = path.join(process.cwd(), "database", "rekap-order");
const LOG = path.join(TARGET, "rekap-log.json");

async function readLog() {
  try {
    return JSON.parse(await fs.readFile(LOG, "utf-8"));
  } catch {
    return [];
  }
}

async function writeLog(data: string[]) {
  await fs.writeFile(LOG, JSON.stringify(data, null, 2));
}

setInterval(async () => {
  const processed = await readLog();
  const files = await fs.readdir(SOURCE);
  const newFiles = files.filter(f => !processed.includes(f));

  if (!newFiles.length) return;

  const orders = [];

  for (const file of newFiles) {
    const data = JSON.parse(
      await fs.readFile(path.join(SOURCE, file), "utf-8")
    );
    orders.push(data);
    processed.push(file);
  }

  const date = new Date();
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yy = String(date.getFullYear()).slice(-2);

  const rekapFile = `REKAP-ORDER-${dd}${mm}${yy}.json`;

  await fs.writeFile(
    path.join(TARGET, rekapFile),
    JSON.stringify(orders, null, 2)
  );

  await writeLog(processed);
}, 5000);