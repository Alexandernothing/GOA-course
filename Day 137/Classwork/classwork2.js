/*
    2)შექმენით ოთხი ცვლადი და შშეინახეთ განსხვავებული მონაცემთა ტიპები ამ ცვლადებში , ერთ ერთ ცვლადში შეინახეთ მასივიც

    შენი დავალეაბაა ოთხივე ცვლადი შეინახო localStorage ში

    ამის შემდეგ შენი დავალებაა კონშოლში გამოიტანო localStroage ში შენახული ინფოირმაციის რაოდენობა

    შემდეგ შენი დავალებაა რომ localStorage დან ამოშალო 4 დან ორი შენთვის სასურველი მნშვნელობა

    ამის შემდეგ დარჩენილი ორი მნშვნელობა წამოიღე localStorage დან და თითოეული შეინახე ცვლადში

    ბოლოს გამოიტანე ამ ცვლადებში შენახული ინფორმაცია კონშოლში
*/

let name1 = "Aleqsandre"
let age1 = 14
let bool = true
let list = ["random1", "random2", false, 23]

localStorage.setItem("username", name1)
localStorage.setItem("age", age1)
localStorage.setItem("boolean", bool)
localStorage.setItem("random list", list)

console.log(localStorage.length)

localStorage.removeItem("bool")
localStorage.removeItem("list")

let name2 = localStorage.getItem("username")
let age2 = localStorage.getItem("age")

console.log(name2)
console.log(age2)