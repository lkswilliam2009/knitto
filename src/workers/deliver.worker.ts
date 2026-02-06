import fs from "fs/promises";
import path from "path";

const SOURCE = path.join("database", "customer-order");
const TARGET = path.join("database", "delivered-order");
const MAX_CONCURRENT = 10;

async function processFile(file: string) {
  const srcPath = path.join(SOURCE, file);
  const tgtPath = path.join(TARGET, file);

  try {
    const data = JSON.parse(await fs.readFile(srcPath, "utf-8"));
    data.status = "Dikirim ke customer";

    await fs.writeFile(tgtPath, JSON.stringify(data, null, 2));
    await fs.unlink(srcPath);
  } catch (err) {
    console.error(`Error file ${file}`, err);
  }
}

setInterval(async () => {
  const files = await fs.readdir(SOURCE);
  const batch = files.slice(0, MAX_CONCURRENT);

  await Promise.allSettled(batch.map(processFile));
}, 10000);