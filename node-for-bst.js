class Node {
  // Private variable declarations
  #value;
  #left;
  #right;

  constructor(value = undefined) {
    this.#value = value;
    this.#left = null;
    this.#right = null;
  }

  // Getters
  get value() {
    return this.#value;
  }

  get left() {
    return this.#left;
  }

  get right() {
    return this.#right;
  }

  // Setters
  set value(newValue) {
    this.#value = newValue;
  }

  set left(newLeft) {
    this.#left = newLeft;
  }

  set right(newRight) {
    this.#right = newRight;
  }
}

export { Node };
