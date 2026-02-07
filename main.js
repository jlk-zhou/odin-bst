import { Tree } from "./bst.js";

const s = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]; 
const tree = new Tree(s)
tree.insert(87);
tree.insert(98); 
tree.insert(7); 
tree.print(); 