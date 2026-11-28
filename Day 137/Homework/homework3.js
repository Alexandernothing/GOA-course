/*
    3)ინფორმაციის წაშლა
    1. LocalStorage-ში შეინახე სამი ინფორმაცია:
    - username
    - email
    - password
    2. წაშალე მხოლოდ password removeItem() მეთოდით.
    3. დანარჩენი ორი ინფორმაცია გამოიტანე კონსოლში.
*/

let username = "IconLord514"
let email = "mleary@email.com"
let password = "G7#pX9!tQ2@fL3"

localStorage.setItem("username", username)
localStorage.setItem("email", email)
localStorage.setItem("password", password)

localStorage.removeItem("password")

console.log(localStorage.getItem("username"))
console.log(localStorage.getItem("email"))