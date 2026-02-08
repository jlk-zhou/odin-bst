import { Tree } from "./bst.js";

// Create a random array for the tree
function createRandomArray(length) {
  const array = [];

  for (let i = 0; i < length; i++) {
    const randomNumber = Math.floor(Math.random() * 100);
    array.push(randomNumber);
  }

  return array;
}
const array = createRandomArray(15); 

// Generate the tree
const tree = new Tree(array); 
tree.print(); 

// Check if the tree is balanced
console.log(tree.isBalanced()); 

// Print all elements in all four orders 
let levelArray = []; 
let preArray = []; 
let postArray = []; 
let inArray = []; 

tree.levelOrderForEach((value) => {
  levelArray.push(value); 
}); 
tree.preOrderForEach((value) => {
  preArray.push(value); 
}); 
tree.postOrderForEach((value) => {
  postArray.push(value); 
}); 
tree.inOrderForEach((value) => {
  inArray.push(value); 
}); 

console.log(`Level order: ${levelArray}`); 
console.log(`Pre order: ${preArray}`); 
console.log(`Post order: ${postArray}`); 
console.log(`In order: ${inArray}`); 

// Unbalancing the tree; 
tree.insert(101); 
tree.insert(102); 
tree.insert(103); 
tree.insert(104); 
tree.insert(105); 
tree.insert(106); 
tree.insert(107); 

tree.print(); 

// Confirm the tree is unbalanced; 
console.log(tree.isBalanced()); 

// Rebalance the tree
tree.rebalance(); 
tree.print(); 

// Confirm the tree is rebalanced
console.log(tree.isBalanced()); 

// Print node values in all four orders again
levelArray = []; 
preArray = []; 
postArray = []; 
inArray = []; 

tree.levelOrderForEach((value) => {
  levelArray.push(value); 
}); 
tree.preOrderForEach((value) => {
  preArray.push(value); 
}); 
tree.postOrderForEach((value) => {
  postArray.push(value); 
}); 
tree.inOrderForEach((value) => {
  inArray.push(value); 
}); 

console.log(`Level order: ${levelArray}`); 
console.log(`Pre order: ${preArray}`); 
console.log(`Post order: ${postArray}`); 
console.log(`In order: ${inArray}`); 