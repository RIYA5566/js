const score = 100;
console.log(score)

const balance = new Number(100)
console.log(balance)

console.log(balance.toString().length)
console.log(balance.toFixed(2))

const otherNumber = 123.7566
console.log(otherNumber.toPrecision(3))

const hundreds = 1000000
console.log(hundreds.toLocaleString())
console.log(hundreds.toLocaleString('en-IN'))

//MATH

//const number=Math.random()
//console.log(number)
//console.log((number*10)+1)
//console.log(Math.floor((number*10)+1))

console.log(Math.random()) //returns a value bw 0 and 1
console.log(Math.random()*10)//to return value bw 0 and 10
console.log((Math.random()*10)+1)//to avoid value to be 0, min will be 1
console.log(Math.floor((Math.random()*10)+1)) // to round off to min

const min = 10;
const max = 20;

console.log(Math.floor(Math.random() * (max-min+1)) + min)

