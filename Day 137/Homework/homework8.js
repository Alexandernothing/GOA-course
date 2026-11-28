/*
    8)
    1. შეინახე LocalStorage-ში 6 სხვადასხვა ჩანაწერი.
    2. გამოიტანე ჩანაწერების რაოდენობა.
    3. წაშალე ერთი კონკრეტული ჩანაწერი removeItem()-ით.
    4. გამოიტანე განახლებული რაოდენობა.
    5. გამოიყენე clear() და წაშალე ყველა ჩანაწერი.
    6. კიდევ ერთხელ შეამოწმე length.
*/

let word1 = "apple"
let word2 = "floor"
let word3 = "garden"
let word4 = "pencil"
let word5 = "table"
let word6 = "plane"

localStorage.setItem("first word", word1)
localStorage.setItem("second word", word2)
localStorage.setItem("third word", word3)
localStorage.setItem("fourth word", word4)
localStorage.setItem("fifth word", word5)
localStorage.setItem("sixth word", word6)

console.log(localStorage.length)

localStorage.removeItem("sixth word")

console.log(localStorage.length)

localStorage.clear()

console.log(localStorage.length)