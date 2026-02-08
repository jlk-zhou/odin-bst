import { Tree } from "./bst.js";

const s = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree = new Tree(s);
tree.print();

console.log(tree.isBalanced());

tree.insert(105);
tree.insert(134);
tree.insert(168);
tree.insert(133);
tree.insert(132);
tree.insert(151);
tree.insert(156);
tree.insert(154);

tree.print();
console.log(tree.isBalanced());

tree.rebalance();
tree.print();
console.log(tree.isBalanced());
