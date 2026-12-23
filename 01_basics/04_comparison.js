console.log(null>0) //false
console.log(null==0) //false
console.log(null>=0) //true

// The reason is that an equality check == and comparison checks <=,>=,<,> work differently
// Comparisons convert null to a number, treating it as 0.
// That's why (null>=0) is true and (null>0) is false

//=== strict chk ie chks data type as well
console.log("2"===2) //false

