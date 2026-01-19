const Tree = require("./tree");

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  }
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
  }
};

const randomNumbers = () => {
  const values = [];
  for (let i = 0; i < 12; i++) {
    values.push(Math.floor(Math.random() * 101));
  }
  return values;
};

let arr = randomNumbers();
let tree = new Tree(arr);

console.log("Balanced?", tree.isBalanced());
console.log("Elements  pre-order:");
tree.preOrderForEach((node) => console.log(node.data));
console.log("__________________");
console.log("Elements  post-order:");
tree.postOrderForEach((node) => console.log(node.data));
console.log("__________________");
console.log("Elements  in-order:");
tree.inOrderForEach((node) => console.log(node.data));
console.log("__________________");

console.log("Balanced?", tree.isBalanced());
prettyPrint(tree.root);

[150, 200, 358, 101].forEach((num) => tree.insert(num));
console.log("Balanced after inserts?", tree.isBalanced());
prettyPrint(tree.root);

tree.rebalance();
console.log("Rebalance tree");
console.log("Balanced after rebalance?", tree.isBalanced());
prettyPrint(tree.root);

console.log("Elements  pre-order:");
tree.preOrderForEach((node) => console.log(node.data));
console.log("__________________");
console.log("Elements  post-order:");
tree.postOrderForEach((node) => console.log(node.data));
console.log("__________________");
console.log("Elements  in-order:");
tree.inOrderForEach((node) => console.log(node.data));
console.log("__________________");
