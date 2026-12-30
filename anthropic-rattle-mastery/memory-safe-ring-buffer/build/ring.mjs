export class Ring {
  #slots;
  #head = 0;
  #size = 0;
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity < 1 || capacity > 64)
      throw Error("Choose 1–64 slots");
    this.#slots = Array(capacity).fill(null);
  }
  push(item) {
    if (typeof item !== "string") throw Error("Use text entries");
    if (this.#size === this.#slots.length) return false;
    this.#slots[(this.#head + this.#size) % this.#slots.length] = item;
    this.#size++;
    return true;
  }
  pop() {
    if (!this.#size) return null;
    const item = this.#slots[this.#head];
    this.#slots[this.#head] = null;
    this.#head = (this.#head + 1) % this.#slots.length;
    this.#size--;
    return item;
  }
  snapshot() {
    return { head: this.#head, size: this.#size, slots: [...this.#slots] };
  }
}
