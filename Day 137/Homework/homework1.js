/*
    1)
    1. შექმენი ცვლადი username, რომელსაც მიანიჭებ შენს სახელს.
    2. შეინახე ეს ინფორმაცია LocalStorage-ში username სახელით.
    3. მიიღე შენახული ინფორმაცია getItem() მეთოდის გამოყენებით.
    4. გამოიტანე მიღებული ინფორმაცია კონსოლში.
*/

let username = "Aleqsandre"

localStorage.setItem("name", username)

let get = localStorage.getItem("username")

console.log(get)