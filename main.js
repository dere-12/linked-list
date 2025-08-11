import { LinkedList } from "./linkedList.js";

const list = new LinkedList();

list.append("test-1");
list.append("test-2");
list.append("test-3");
// list.append("test-4");
// list.prepend("prep");

// console.log(list);
// console.log(list.size());
// console.log(list.at(0));

// console.log(list.pop());
// console.log(list);
// console.log(list.at(0));
// console.log(list.at(1));

list.removeAt(1);

console.log(list.toString());
