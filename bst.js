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

  set root(newRoot) {
    this.#root = newRoot;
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

  includes(value) {
    // Start from the root
    let currentNode = this.root;

    while (true) {
      // Exit the loop either we reach the bottom
      if (currentNode === null) return false;
      // Or we found the value
      if (currentNode.value === value) return true;

      // Otherwise, just keep going deeper
      if (currentNode.value < value) {
        currentNode = currentNode.right;
      } else if (currentNode.value > value) {
        currentNode = currentNode.left;
      }
    }
  }

  insert(value) {
    let currentNode = this.root;
    let newNode = new Node(value);

    // Insert this new node as root if tree is empty
    if (currentNode === null) {
      this.root = newNode;
      return;
    }

    while (true) {
      // If the tree is not empty, we start our journey down
      // Start from the root node which is current
      // If value equals current node do nothing
      if (currentNode.value === value) return;

      // Otherwise move down
      if (value < currentNode.value) {
        // Insert if we hit bottom
        if (currentNode.left === null) {
          currentNode.left = newNode;
        }
        // Otherwise keep going
        currentNode = currentNode.left;
      } else if (value > currentNode.value) {
        // Again, insert if we hit bottom
        if (currentNode.right === null) {
          currentNode.right = newNode;
        }
        currentNode = currentNode.right;
      }
    }
  }

  deleteItem(value, currentNode = this.root) {
    if (currentNode === null) {
      return currentNode;
    }

    // We haven't found the value for current node
    if (value < currentNode.value) {
      currentNode.left = this.deleteItem(value, currentNode.left);
    } else if (value > currentNode.value) {
      currentNode.right = this.deleteItem(value, currentNode.right);
    }

    // We have found the value at current node
    else {
      // Node with 0 or 1 child
      if (currentNode.left === null) {
        return currentNode.right;
      }
      if (currentNode.right === null) {
        return currentNode.left;
      }

      // Node with 2 children
      const successor = this.#getSuccessor(currentNode);
      currentNode.value = successor.value;
      currentNode.right = this.deleteItem(successor.value, currentNode.right);
    }
    return currentNode;
  }

  levelOrderForEach(callback) {
    if (!callback || typeof callback !== "function") {
      throw new Error("Callback function expected");
    }

    const queue = [];

    let currentNode = this.root;
    if (currentNode === null) return;
    queue.push(currentNode);

    while (queue.length !== 0) {
      currentNode = queue.shift();
      callback(currentNode.value);
      if (currentNode.left) queue.push(currentNode.left);
      if (currentNode.right) queue.push(currentNode.right);
    }
  }

  inOrderForEach(callback, currentNode = this.root) {
    if (!callback || typeof callback !== "function") {
      throw new Error("Callback function expected");
    }

    // Base case: stop if we reach the bottom
    if (!currentNode) return;

    // Recursive step
    this.inOrderForEach(callback, currentNode.left);
    callback(currentNode.value);
    this.inOrderForEach(callback, currentNode.right);
  }

  preOrderForEach(callback, currentNode = this.root) {
    if (!callback || typeof callback !== "function") {
      throw new Error("Callback function expected");
    }

    // Base case: stop if we reach the bottom
    if (!currentNode) return;

    // Recursive step
    callback(currentNode.value);
    this.preOrderForEach(callback, currentNode.left);
    this.preOrderForEach(callback, currentNode.right);
  }

  postOrderForEach(callback, currentNode = this.root) {
    if (!callback || typeof callback !== "function") {
      throw new Error("Callback function expected");
    }

    // Base case: stop if we reach the bottom
    if (!currentNode) return;

    // Recursive step
    this.postOrderForEach(callback, currentNode.left);
    this.postOrderForEach(callback, currentNode.right);
    callback(currentNode.value);
  }

  height(value) {
    // Find the corresponding node for the value
    // Start from the root
    let currentNode = this.root;

    while (true) {
      // We haven't found the value, abort
      if (currentNode === null) return;
      // We've found the value, currentNode is set
      if (value === currentNode.value) break;

      // Go deeper down the tree
      if (value < currentNode.value) currentNode = currentNode.left;
      else if (value > currentNode.value) currentNode = currentNode.right;
    }

    // Find the height recursively
    return this.#heightRecur(currentNode);
  }

  depth(value) {
    let currentNode = this.root;
    let depth = 0;

    while (true) {
      if (currentNode === null) return;
      if (value === currentNode.value) break;

      depth += 1;

      if (value < currentNode.value) currentNode = currentNode.left;
      else if (value > currentNode.value) currentNode = currentNode.right;
    }

    return depth;
  }

  isBalanced() {
    return this.#isBalancedRecur(this.root);
  }

  rebalance() {
    const array = [];
    this.inOrderForEach((value) => {
      array.push(value);
    });
    const processedArray = [...new Set(array)].sort((a, b) => a - b);
    
    this.root = this.#buildTree(processedArray);
  }

  // Private functions
  // Initializes the tree
  #buildTree(array) {
    // Make sure the array's elements are unique and sorted
    const processedArray = [...new Set(array)].sort((a, b) => a - b);
    return this.#buildTreeRecur(processedArray, 0, processedArray.length - 1);
  }

  // Recursive function called when initializing tree
  #buildTreeRecur(array, start, end) {
    if (start > end) return null;

    const mid = start + Math.floor((end - start) / 2);
    const root = new Node(array[mid]);

    root.left = this.#buildTreeRecur(array, start, mid - 1);
    root.right = this.#buildTreeRecur(array, mid + 1, end);

    return root;
  }

  #heightRecur(node) {
    // Base case
    if (node === null) return -1;

    // Recursive step
    const leftHeight = this.#heightRecur(node.left);
    const rightHeight = this.#heightRecur(node.right);

    return Math.max(leftHeight, rightHeight) + 1;
  }

  // Helper function for deleting a node in the tree
  #getSuccessor(current) {
    current = current.right;
    while (current !== null && current.left !== null) {
      current = current.left;
    }
    return current;
  }

  #isBalancedRecur(current) {
    if (current === null) return true;

    // Check root node
    const leftHeight = this.#heightRecur(current.left);
    const rightHeight = this.#heightRecur(current.right);
    const diff = Math.abs(leftHeight - rightHeight);

    if (diff > 1) return false;
    if (this.#isBalancedRecur(current.left) === false) return false;
    if (this.#isBalancedRecur(current.right) === false) return false;
    return true;
  }
}

export { Tree };
