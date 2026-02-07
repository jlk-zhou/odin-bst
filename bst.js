import { Node } from "./node-for-bst.js";

class Tree {
  // Private variables
  #array;
  #root;

  constructor(array = []) {
    // Ensures that all elements are unique
    this.#array = array;
    this.#root = this.#buildTree(this.#array);
  }

  get array() {
    return this.#array;
  }

  get root() {
    return this.#root;
  }

  // The function that kicks off the recursive process
  #buildTree(array) {
    // Make sure the array's elements are unique and sorted
    const processedArray = [...new Set(array)].sort();
    return this.#buildTreeRecur(processedArray, 0, processedArray.length - 1);
  }

  #buildTreeRecur(array, start, end) {
    if (start > end) return null;

    const mid = start + Math.floor((end - start) / 2);
    const root = new Node(array[mid]);

    root.left = this.#buildTreeRecur(array, start, mid - 1);
    root.right = this.#buildTreeRecur(array, mid + 1, end);

    return root;
  }

  print() {
    const prettyPrint = (node, prefix = "", isLeft = true) => {
      if (node === null || node === undefined) {
        return;
      }

      prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
      console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
      prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
    };

    prettyPrint(this.root);
  }
}

export { Tree };
