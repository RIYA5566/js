//Singleton
//object.create

//object literals
const mySym = Symbol("key1")

const JSuser = {
    name : "Riya",
    [mySym] : "myKey1",
    age : 21,
    email : "riya@gmail.com",
    isLoggedIn : false,
    lastLoginDays : ["Monday", "Wednesday"]
}

// console.log(JSuser.email)
// console.log(JSuser["email"])
// console.log(JSuser[mySym])

// JSuser.email = "riya@chatgpt.com"
// //Object.freeze(JSuser)

// JSuser.email = "riya@yahoo.com"
// console.log(JSuser);

JSuser.greeting = function() {
    console.log("Hi JS User")
}

JSuser.greeting2 = function() {
    console.log(`Hi JS User, ${this.name}`)
}

console.log(JSuser.greeting());
console.log(JSuser.greeting2());
