# 🌳 Binary Search Tree (BST)

A balanced Binary Search Tree implementation in JavaScript, built as part of **The Odin Project** curriculum.  
This project focuses on tree construction, traversal algorithms, balancing, and performance considerations.

---

## 🧠 Overview

This project implements a **Binary Search Tree** with support for:

- Automatic tree construction from an array
- Recursive and iterative traversals
- Insertion and deletion
- Balance checking and rebalancing
- Height and depth calculations

The tree is initially built as a **balanced BST** and can rebalance itself after becoming unbalanced.

---

## ✨ Features

- Build a balanced BST from an array
- Insert and delete nodes
- Find nodes by value
- Multiple traversal methods:
  - Level-order (BFS)
  - In-order
  - Pre-order
  - Post-order
- Height and depth calculations
- Balance detection
- Tree rebalancing
- Pretty-print visualization for debugging

---

## 🛠️ Built With

- JavaScript (ES6+)
- Node.js

---

## 📚 API Reference

### Tree Methods

| Method                  | Description                                     |
| ----------------------- | ----------------------------------------------- |
| `insert(value)`         | Inserts a value into the tree                   |
| `delete(value)`         | Removes a value from the tree                   |
| `find(value)`           | Returns the node containing the value or `null` |
| `levelOrderForEach(cb)` | Breadth-first traversal                         |
| `inOrderForEach(cb)`    | In-order traversal                              |
| `preOrderForEach(cb)`   | Pre-order traversal                             |
| `postOrderForEach(cb)`  | Post-order traversal                            |
| `height(value?)`        | Returns height of tree or node                  |
| `depth(value)`          | Returns depth of a node                         |
| `isBalanced()`          | Checks if the tree is balanced                  |
| `rebalance()`           | Rebalances the tree                             |

---

## ⚡ Performance Characteristics

| Operation | Average Case | Worst Case |
| --------- | ------------ | ---------- |
| Insert    | O(log n)     | O(n)       |
| Delete    | O(log n)     | O(n)       |
| Find      | O(log n)     | O(n)       |
| Traversal | O(n)         | O(n)       |

> Worst case occurs when the tree becomes completely unbalanced.

---

## 🧪 Testing

Run the test file:

```bash
node test.js
```

### The test suite:

-Generates a random array

-Builds a balanced tree

-Performs all traversal methods

-Forces the tree to become unbalanced

-Rebalances the tree

-Verifies correctness after rebalancing

## 📁 Project Structure

```text
BinarySearchTree/
├── node.js        # Node class
├── tree.js        # Tree logic and algorithms
├── test.js        # Test script and visualization
├── README.md      # Documentation
└── .gitignore
```

## 🎯 Design Decisions

-Recursive algorithms: Chosen for clarity and learning purposes

-Separate Node class: Improves readability and reusability

-In-order rebuild for rebalancing: Guarantees balanced reconstruction

-Duplicate removal: Ensures BST integrity

-Private class methods: Used to encapsulate internal logic

## 🔍 Edge Cases Handled

-Empty tree initialization

-Duplicate values in input arrays

-Deleting nodes with:

-No children

-One child

-Two children

-Searching for non-existent values

-Traversal on empty trees

## 🧩 Example Usage

```js
const Tree = require("./tree");

// Create a tree from an array
const tree = new Tree([10, 20, 30, 40, 50, 60]);

// Insert values
tree.insert(25);
tree.insert(5);

// Check if tree is balanced
console.log(tree.isBalanced()); // true or false

// Traverse the tree
console.log("In-order:");
tree.inOrderForEach((node) => console.log(node.data));

console.log("Pre-order:");
tree.preOrderForEach((node) => console.log(node.data));

console.log("Post-order:");
tree.postOrderForEach((node) => console.log(node.data));

// Find a value
const found = tree.find(25);
console.log(found ? found.data : "Not found");

// Get depth and height
tree.depth(25); // Logs and returns depth
tree.height(); // Height of entire tree
tree.height(20); // Height of a specific node

// Force imbalance
tree.insert(100);
tree.insert(200);
tree.insert(300);

console.log("Balanced after inserts?", tree.isBalanced());

// Rebalance the tree
tree.rebalance();

console.log("Balanced after rebalance?", tree.isBalanced());
```

## 🤝 Contributing

This is a learning project from The Odin Project.
Feel free to fork and experiment, but contributions are not actively maintained.

## 📄 License

Educational project — free to use for learning purposes.

## 🙏 Acknowledgments

-The Odin Project for the assignment

-JavaScript community for documentation and resources

---
