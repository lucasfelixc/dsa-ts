export class Queue<T> {
  private count = 0;
  private lowestCount = 0;
  private items: Record<number, T> = {};

  enqueue(element: T): void {
    this.items[this.count] = element;
    this.count++;
  }

  dequeue(): T | undefined {
    if (this.isEmpty()) {
      return undefined;
    }

    const result = this.items[this.lowestCount];
    delete this.items[this.lowestCount];
    this.lowestCount++;

    return result;
  }

  isEmpty(): boolean {
    return this.size() === 0;
  }

  size(): number {
    return this.count - this.lowestCount;
  }

  peek(): T | undefined {
    if (this.isEmpty()) {
      return undefined;
    }

    return this.items[this.lowestCount];
  }

  clear(): void {
    this.items = {};
    this.count = 0;
    this.lowestCount = 0;
  }
}
