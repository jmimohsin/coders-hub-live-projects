export class Cache {
  #index = new Map();
  #root = {};
  constructor(limit) {
    if (!Number.isInteger(limit) || limit < 0 || limit > 10000)
      throw Error("Choose 0 to 10000 slots");
    this.limit = limit;
    this.#root.next = this.#root.prev = this.#root;
  }
  #detach(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }
  #recent(node) {
    const end = this.#root,
      prev = end.prev;
    prev.next = node;
    node.prev = prev;
    node.next = end;
    end.prev = node;
  }
  get(key) {
    const node = this.#index.get(key);
    if (!node) return { hit: false };
    this.#detach(node);
    this.#recent(node);
    return { hit: true, value: node.value };
  }
  put(key, value) {
    let node = this.#index.get(key);
    if (node) this.#detach(node);
    else {
      node = { key };
      this.#index.set(key, node);
    }
    node.value = value;
    this.#recent(node);
    if (this.#index.size > this.limit) {
      const first = this.#root.next;
      this.#detach(first);
      this.#index.delete(first.key);
      return first.key;
    }
  }
  keys() {
    const keys = [];
    for (let p = this.#root.next; p !== this.#root; p = p.next) keys.push(p.key);
    return keys;
  }
}
