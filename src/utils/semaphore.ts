export default class Semaphore {
  private queue: (() => void)[] = [];
  private running: number = 0;

  constructor(private readonly maxConcurrency: number) {}

  async acquire(): Promise<void> {
    if (this.running < this.maxConcurrency) {
      this.running++;
      return;
    }

    await new Promise<void>(resolve => {
      this.queue.push(resolve);
    });

    this.running++;
  }

  release(): void {
    this.running--;

    if (this.queue.length > 0) {
      const next = this.queue.shift();
      next?.();
    }
  }

  async use<T>(fn: () => Promise<T>): Promise<T> {
    await this.acquire();
    try {
      return await fn();
    } finally {
      this.release();
    }
  }
}