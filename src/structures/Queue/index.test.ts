import { beforeEach, describe, expect, it } from "vitest";
import { Queue } from "./index";

type User = {
  name: string;
  age: number;
};

describe("Queue", () => {
  let queue: Queue<User>;

  beforeEach(() => {
    queue = new Queue<User>();
  });

  it("should allow enqueue a user", () => {
    const user = {
      name: "John Doe",
      age: 26,
    };

    queue.enqueue(user);

    expect(queue.isEmpty()).toBe(false);
    expect(queue.peek()).toEqual(user);
    expect(queue.size()).toBe(1);
  });

  it("should allow dequeue a user", () => {
    const firstUser = {
      name: "John Doe",
      age: 26,
    };

    const secondUser = {
      name: "Michael Fill",
      age: 30,
    };

    queue.enqueue(firstUser);

    queue.enqueue(secondUser);

    expect(queue.size()).toBe(2);

    queue.dequeue();

    expect(queue.size()).toBe(1);
    expect(queue.peek()).toEqual(secondUser);
  });

  it("should allow clear a queue", () => {
    queue.enqueue({
      name: "John Doe",
      age: 26,
    });

    queue.enqueue({
      name: "Michael Fill",
      age: 30,
    });

    expect(queue.size()).toBe(2);

    queue.clear();

    expect(queue.size()).toBe(0);
    expect(queue.peek()).toBe(undefined);
  });
});
