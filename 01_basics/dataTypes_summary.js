// Primitive

// 7 types : String, Number, Boolean, null, undefined, Symbol, BigInt

const bigNumber =54645446746548458n

// JavaScript is a dynamically typed language

// Reference (Non-Primitive)

// Arrays, Objects, Functions

const fruits = ["apple", "banana", "chikoo"]

let myObj = {
    name:"riya",
    age:21
}

const myFunc = function() {
    console.log("Hello World");
}

// Stack (Primitive), Heap (Non-Primitive)

let myName = "Riya"

let anotherName = myName

anotherName= "Tiya"

console.log(anotherName)
console.log(myName)

//Stack memory creates a copy of variable, so original variable
//  value doesnt change

let userOne = {
    email : "user1@gmail.com",
    upi : "user@icici"
}

let userTwo = userOne
userTwo.email = "riya@gmail.com"

console.log(userOne.email);
console.log(userTwo.email);


//In Heap Memory, reference to same variable is given so on 
// changing any value the original value is also changed
