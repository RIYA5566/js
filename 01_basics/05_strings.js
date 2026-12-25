const name = "Riya"

const repoCnt = 20

//console.log(name+repoCnt + "Repos")

console.log(`Hello my name is ${name} and my total git repositories are ${repoCnt}`)

const gameName = new String("Snakes and Ladders")
console.log(gameName[0]);
console.log(gameName.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(4));
console.log(gameName.indexOf('a'));

const newString = gameName.substring(0,4)
console.log(newString)

const anotherString = gameName.slice(-4)
console.log(anotherString)

const url="www.google.com";
console.log(url)
const new_url=url.replace("google","yahoo") //doesnt modify original url, creates new url, since strings are immutable
console.log(new_url)

console.log(url.includes('google'))
console.log(url.includes('yahoo'))

console.log(gameName.split(' '))