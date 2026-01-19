const Node = require("./node");
class Tree {
  #sortedArr;
  constructor(array) {
    if (!this.#isValid(array))
      throw new Error("Array must contain valid numbers");

    //sort and clean duplicates on a copy
    this.#sortedArr = [...new Set([...array].sort((a, b) => a - b))];
    this.root = this.#buildTree(this.#sortedArr);
  }

  #isValid(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
      console.error("Input must be a valid non-empty array");
      return false;
    }

    return arr.every(
      (item) => typeof item === "number" && Number.isFinite(item),
    );
  }

  #buildTree(arr, start = 0, end = arr.length - 1) {
    if (start > end) return null;

    let mid = Math.floor((start + end) / 2);
    let node = new Node(arr[mid]);

    node.left = this.#buildTree(arr, start, mid - 1);
    node.right = this.#buildTree(arr, mid + 1, end);

    return node;
  }

  #insertNode(root, key) {
    // base care
    if (root === null) return new Node(key);

    if (key !== root.data) {
      if (key < root.data) {
        root.left = this.#insertNode(root.left, key);
      } else {
        root.right = this.#insertNode(root.right, key);
      }
    } else {
      console.error("**Duplicates can't be added to the tree***");
    }

    // return the node pointer
    return root;
  }

  insert(key) {
    this.root = this.#insertNode(this.root, key);
  }

  #deleteNode(root, key) {
    // base case (node not found)
    if (root === null) {
      console.error("Node not found");
      return null;
    }

    if (key < root.data) {
      // value is on the left subtree
      root.left = this.#deleteNode(root.left, key);
    } else if (key > root.data) {
      // value is on the right subtree
      root.right = this.#deleteNode(root.right, key);
    } else {
      // value to delete is found

      // case: node with 0 or 1 child
      if (root.left === null) return root.right;
      if (root.right === null) return root.left;

      // case: node has 2 children

      // find the smallest node on the right subtree
      const succ = this.#getSuccesor(root.right);

      // replace node's data with successor data
      root.data = succ.data;

      // delete successor node
      root.right = this.#deleteNode(root.right, succ.data);
    }

    return root;
  }

  #getSuccesor(node) {
    while (node.left !== null) {
      node = node.left;
    }
    return node;
  }

  delete(key) {
    this.root = this.#deleteNode(this.root, key);
    if (this.root === null) {
      console.log("Tree is empty");
    }
  }

  levelOrderForEach(callback) {
    // Strict check for function
    if (typeof callback !== "function") {
      throw new Error("Callback function is required");
    }

    if (this.root === null) return;

    const queue = [this.root];

    while (queue.length > 0) {
      const current = queue.shift();
      callback(current); // Always call callback

      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
    }
  }

  // For learning purposes only
  // Level-order traversal is inherently a breadth-first search
  // recursion on BFS is not efficient
  levelOrderForEachRecursive(callback) {
    if (typeof callback !== "function") {
      throw new Error("Callback function is required");
    }

    if (this.root === null) return;

    // Get tree height first
    const height = this.#height(this.root);

    // Process each level
    for (let level = 1; level <= height; level++) {
      this.#processLevel(this.root, level, callback);
    }
  }

  #processLevel(node, level, callback) {
    if (node === null) return;

    if (level === 1) {
      callback(node);
    } else if (level > 1) {
      this.#processLevel(node.left, level - 1, callback);
      this.#processLevel(node.right, level - 1, callback);
    }
  }

  #height(node) {
    if (node === null) return 0;
    return 1 + Math.max(this.#height(node.left), this.#height(node.right));
  }

  //Inorder Traversal (Left → Root → Right)
  inOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("Callback function is required");
    }

    if (this.root === null) return;

    this.root.inOrderTraversal(callback);
  }

  //Preorder Traversal (Root → Left → Right)
  preOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("Callback function is required");
    }

    if (this.root === null) return;

    this.root.preOrderTraversal(callback);
  }

  //Postorder Traversal (Left → Right → Root)
  postOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("Callback function is required");
    }

    if (this.root === null) return;

    this.root.postOrderTraversal(callback);
  }

  #findNode(node, key) {
    // base case (node not found)
    if (node === null) return null;

    // node found
    if (key === node.data) return node;

    if (key < node.data) {
      // node is on the left subtree
      return this.#findNode(node.left, key);
    } else {
      // node in on the right subtree
      return this.#findNode(node.right, key);
    }
  }

  find(key) {
    const foundNode = this.#findNode(this.root, key);
    if (foundNode === null) {
      console.log("Item not found");
    }
    return foundNode;
  }

  #getDepth(node, key, currentDepth) {
    if (node === null) return -1;

    if (key === node.data) {
      return currentDepth;
    }

    if (key < node.data) {
      return this.#getDepth(node.left, key, currentDepth + 1);
    } else {
      return this.#getDepth(node.right, key, currentDepth + 1);
    }
  }

  depth(key) {
    const depth = this.#getDepth(this.root, key, 0);

    if (depth < 0) {
      console.log("Item not found");
      return null;
    } else {
      console.log("Item: ", key, " has a depth of: ", depth);
      return depth;
    }
  }

  #getHeight(node) {
    // Base case: empty subtree has height -1 (by convention)
    // OR height 0 if you count nodes instead of edges
    if (node === null) return -1;

    // Recursively get heights of left and right subtrees
    const leftHeight = this.#getHeight(node.left);
    const rightHeight = this.#getHeight(node.right);

    // Height = max(left, right) + 1
    return Math.max(leftHeight, rightHeight) + 1;
  }

  height(key = null) {
    // If no key provided, return height of entire tree
    if (key === null) {
      const height = this.#getHeight(this.root);
      console.log(`Tree height: ${height}`);
      return height;
    }

    // Find the node first
    const node = this.#findNode(this.root, key);

    // Return null if not found
    if (node === null) {
      console.log(`Item ${key} not found`);
      return null;
    }

    // Calculate height of that specific node
    const nodeHeight = this.#getHeight(node);
    console.log(`Node ${key} height: ${nodeHeight}`);
    return nodeHeight;
  }

  #checkBalance(node) {
    if (node === null) return 0;

    const leftHeight = this.#checkBalance(node.left);
    if (leftHeight === -1) return -1;

    const rightHeight = this.#checkBalance(node.right);
    if (rightHeight === -1) return -1;

    if (Math.abs(leftHeight - rightHeight) > 1) {
      return -1;
    }

    return 1 + Math.max(leftHeight, rightHeight);
  }

  isBalanced() {
    return this.#checkBalance(this.root) !== -1;
  }

  #inOrderToArray(node, result) {
    if (node === null) return;

    this.#inOrderToArray(node.left, result);
    result.push(node.data);
    this.#inOrderToArray(node.right, result);
  }

  rebalance() {
    if (this.root === null) return;
    if (!this.isBalanced()) {
      const valuesSorted = [];
      this.#inOrderToArray(this.root, valuesSorted);

      this.root = this.#buildTree(valuesSorted);
    }
  }
}

module.exports = Tree;
