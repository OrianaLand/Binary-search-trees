class Node {
  constructor(data, start = null, end = null) {
    this.data = data;
    this.left = start;
    this.right = end;
  }

  inOrderTraversal(callback) {
    if (this.left) this.left.inOrderTraversal(callback);
    callback(this);
    if (this.right) this.right.inOrderTraversal(callback);
  }

  preOrderTraversal(callback) {
    callback(this);
    if (this.left) this.left.preOrderTraversal(callback);
    if (this.right) this.right.preOrderTraversal(callback);
  }

  postOrderTraversal(callback) {
    if (this.left) this.left.postOrderTraversal(callback);
    if (this.right) this.right.postOrderTraversal(callback);
    callback(this);
  }
}

module.exports = Node;
