/*
    2)მომხმარებლის ინფორმაცია
    1. შექმენი სამი ცვლადი: name, age, city.
    2. თითოეული მათგანი შეინახე LocalStorage-ში.
    3. მიიღე სამივე ინფორმაცია LocalStorage-დან.
    4. გამოიტანე კონსოლში შემდეგი ფორმით:
    My name is Goga.
    I am 25 years old.
    I live in Tbilisi.
*/

let name = prompt("Your name:")
let age = Number(prompt("Your age:"))
let city = prompt("The city that you live in:")

localStorage.setItem("name", name)
localStorage.setItem("age", age)
localStorage.setItem("city", city)

let getName = localStorage.getItem("name")
let getAge = localStorage.getItem("age")
let getCity = localStorage.getItem("city")

console.log(`My name is ${getName}`)
console.log(`I am ${getAge} years old`)
console.log(`I live in ${getCity}`)