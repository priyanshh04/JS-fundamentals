/*let add=function(a,b){
    return a+b;
}

console.log(add(5, 3));

function subtract(a,b){
    return a-b;
}
console.log(subtract(5,3));

let multiply=(a,b)=>{
    return a*b;
}
console.log(multiply(2,3));
*/

/*let add = function(a, b) {
    return a + b;
};

document.getElementById("result").innerText = add(5, 3);
*/

/*const isPrime = (n) => {
    if (n <= 1)
        return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0)
            return false;
    }

    return true;
};

document.getElementById("result").innerText = isPrime(7);
*/

// Universal output function
//const show = (value) => {
  //  document.getElementById("result").innerText += value + "\n";
//};

/*
// Addition
const add = (a, b) => a + b;

// Multiplication
const multiply = (a, b) => a * b;

// Square
const square = n => n * n;

// Even number
const isEven = n => n % 2 === 0;

// Display outputs
show(add(5, 3));
show(multiply(4, 5));
show(square(6));
show(isEven(10));
show("Hello World");
*/

/*class Node{
    //#data

    constructor(data){
        //this.#data=data;
        this.data=data;
        this.next=null;
        this.prev=null;
    }
    
    getdata(){
        //return this.#data;
        return this.data;
    }
}

class LinkedList{
    constructor() {
        this.head = null;
    }

    insertBegin(data){
        if(this.head===null){
            this.head=new Node(data);
        }else{
            let nNode=new Node(data);
            nNode.next=this.head;
            this.head=nNode;
        }
    }

    printList(){
        let dummy=this.head;
        while(dummy!==null){
            console.log(dummy.getdata() + " -> ");
            dummy=dummy.next;
        }
    }
}

class Stack extends LinkedList{
    super(s){}
}

let list=new LinkedList();
list.insertBegin(10);
list.insertBegin(20);
list.insertBegin(30);

list.printList();
*/

const student={
    name:'Rahul',
    age:22
}

console.log(student);
console.log(student.name);
console.log(student.age);

const studentData = {
    name: 'Rahul',
    age: 22,

    display: function() {
        console.log(this.name);
        console.log(this.age);
    }
};

studentData.display();

const students = {
    name: 'Rahul',
    age: 22,

    display() {
        console.log(this.name, this.age);
    }
};

students.display();