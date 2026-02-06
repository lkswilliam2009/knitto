import fs from "fs/promises";

export async function writeFileWithRetry(
  path: string,
  data: any,
  retry = 3
): Promise<void> {
  try {
    await fs.writeFile(path, JSON.stringify(data, null, 2));
  } catch (err) {
    if (retry === 0) throw err;
    return writeFileWithRetry(path, data, retry - 1);
  }
}