/*
    1)შექმენი შემდეგი ცვლადები --> age , name , adress, friends -> უნდა იყოს მეგობრების სია

    ზემოთ მოცემული 4 ცვლადში შენახული ყველა მნიშვნელობა შეინახეთ Localstorage ში , გამოიყენეთ localstorage.setItem() ინფორმაციის შესანახად , გახსენით inspect --> applications --> localStorage და ნახეთ შეინახა თუ არა ეს ინფორმაცია 
*/

let age = 17
let name = "Jose"
let adress = "USA"
let friends = ["John", "Max", "Luke", "Mateo"]

localStorage.setItem("age", age)
localStorage.setItem("username", name)
localStorage.setItem("adress", adress)
localStorage.setItem("friends", friends)