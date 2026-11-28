/*
    6)let products = ["Laptop", "Phone", "Tablet"];


    1. შეინახე Array LocalStorage-ში.
    2. მიიღე შენახული Array.
    3. დაამატე მას ახალი პროდუქტი "Headphones".
    4. განახლებული Array კვლავ შეინახე LocalStorage-ში.
    5. გამოიტანე საბოლოო Array კონსოლში.
*/

let products = ["Laptop", "Phone", "Tablet"]

localStorage.setItem("array", JSON.stringify(products))

let getProducts = JSON.parse(localStorage.getItem("array"))

getProducts.push("Headphones")

localStorage.setItem("new array", getProducts)

console.log(getProducts)