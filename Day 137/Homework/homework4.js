/*
    4)შენახული ინფორმაციის რაოდენობა
    1. LocalStorage-ში შეინახე 5 სხვადასხვა ინფორმაცია.
    2. length თვისების გამოყენებით გაიგე, რამდენი ჩანაწერია შენახული.
    3. წაშალე ორი ჩანაწერი.
    4. თავიდან შეამოწმე ჩანაწერების რაოდენობა.
*/

let name = "Aleqsandre"
let lastname = "Egutia"
let age = 14
let country = "Georgia"
let academy = "GOA"

localStorage.setItem("name", name)
localStorage.setItem("lastname", lastname)
localStorage.setItem("age", age)
localStorage.setItem("country", country)
localStorage.setItem("academy", academy)

console.log(localStorage.length)

localStorage.removeItem("country")
localStorage.removeItem("academy")

console.log(localStorage.length)