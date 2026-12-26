//array

const myArr = [0,1,2,3]
const myArr2 = new Array(1,2,3,4)

//Array Methods

// myArr.push(4)
// myArr.push(5)
// myArr.pop()

// myArr.unshift(5) //inserts value at start
// console.log(myArr)

// myArr.shift()
// console.log(myArr)

// console.log(myArr.includes(3))
// console.log(myArr.indexOf(3))

// const newArr = myArr.join() //join() converts arr to string
// console.log(typeof newArr)

//slice, splice

console.log("A ",myArr)
const myn1 = myArr.slice(1,3)//slice doesnt modify original arr

console.log("B ",myArr)
const myn2 = myArr.splice(1,3) //splice removes elements from original arr

console.log(myn1);
console.log(myn2);
console.log("C ",myArr)