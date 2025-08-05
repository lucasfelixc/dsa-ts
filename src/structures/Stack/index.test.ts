import { describe, it, expect, beforeEach } from "vitest";
import { Stack } from "./index";

describe("Stack", () => {
  let stack: Stack<number>;

  beforeEach(() => {
    stack = new Stack<number>();
  });

  it("should initialize empty", () => {
    expect(stack.isEmpty()).toBe(true);
    expect(stack.size()).toBe(0);
  });

  it("should push elements onto the stack", () => {
    stack.push(1);
    stack.push(2);
    stack.push(3);

    expect(stack.size()).toBe(3);
    expect(stack.peek()).toBe(3);
    expect(stack.isEmpty()).toBe(false);
  });

  it("should pop elements from the stack", () => {
    stack.push(1);
    stack.push(2);
    stack.push(3);

    expect(stack.pop()).toBe(3);
    expect(stack.size()).toBe(2);
    expect(stack.peek()).toBe(2);
  });
});
