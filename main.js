import { Tree } from "./bst.js";

const s = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]; 
const tree = new Tree(s)
tree.print(); 

const target = 4
tree.deleteItem(target); 
console.log(`------Deleted ${target} from the tree------`)
tree.print(); 

function timesTwo(n) {
  console.log(n * 2); 
}

tree.levelOrderForEach(timesTwo)