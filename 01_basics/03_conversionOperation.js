let score = "33"

console.log(typeof(score))

let valueInNumber = Number(score)
console.log(typeof(valueInNumber))
console.log(typeof(NaN)) //number

// "33" => 33
// "33abc" => NaN
// true => 1; false => 0

let isLoggedIn = 1

let isBooleanLoggedIn = Boolean(isLoggedIn)
console.log(isBooleanLoggedIn)

// 1 => true; 0 => false
// "" => false
// "riya" => true

let someNumber = 11

let stringNumber = String(someNumber)
console.log(stringNumber)
console.log(typeof(stringNumber))