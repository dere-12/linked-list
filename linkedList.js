class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  append(value) {
    const node = new Node();
    node.value = value;

    if (this.head === null) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.nextNode = node;
      this.tail = node;
    }
  }

  prepend(value) {
    const node = new Node();
    node.value = value;

    if (this.head === null) {
      this.head = node;
      this.tail = node;
    } else {
      node.nextNode = this.head;
      this.head = node;
    }
  }

  size() {
    let sum = 0;
    let currentNode = this.head;

    while (currentNode !== null) {
      sum++;
      currentNode = currentNode.nextNode;
    }

    return sum;
  }

  at(index) {
    if (index < 0 || index >= this.size()) {
      return null;
    }

    let currentNode = this.head;
    let count = 0;

    while (count < index) {
      currentNode = currentNode.nextNode;
      count++;
    }

    return currentNode;
  }

  pop() {
    if (this.head === null) {
      return null;
    }

    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
      return null;
    }

    const size = this.size();
    const secondLastNode = this.at(size - 2);
    secondLastNode.nextNode = null;
    this.tail = secondLastNode;
  }

  contains(value) {
    let currentNode = this.head;

    while (currentNode !== null) {
      if (currentNode.value === value) {
        return true;
      }
      currentNode = currentNode.nextNode;
    }

    return false;
  }

  find(value) {
    let currentNode = this.head;
    let index = 0;

    while (currentNode !== null) {
      if (currentNode.value === value) {
        return index;
      }
      currentNode = currentNode.nextNode;
      index++;
    }

    return null;
  }

  toString() {
    let currentNode = this.head;
    let str = "";

    while (currentNode !== null) {
      str += `(${currentNode.value})`;
      if (currentNode.nextNode !== null) {
        str += " -> ";
      }
      currentNode = currentNode.nextNode;
    }

    str += " -> null";
    return str;
  }
}

class Node {
  constructor() {
    this.value = null;
    this.nextNode = null;
  }
}

export { LinkedList };
