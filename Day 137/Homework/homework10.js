/*
    10)
    let cart = [
        { name: "Laptop", price: 2500 },
        { name: "Mouse", price: 80 },
        { name: "Keyboard", price: 150 }
    ];


    შეასრულე:
    1. შეინახე კალათა LocalStorage-ში.
    2. მიიღე შენახული კალათა.
    3. დაამატე ახალი პროდუქტი "Monitor", რომლის ფასია 700.
    4. წაშალე "Mouse" Array-დან.
    5. გამოთვალე კალათაში არსებული პროდუქტების საერთო ღირებულება.
    6. შეინახე განახლებული კალათა LocalStorage-ში.
    7. გამოიტანე საბოლოო კალათა და საერთო ღირებულება.
*/

let cart = [
    { name: "Laptop", price: 2500 },
    { name: "Mouse", price: 80 },
    { name: "Keyboard", price: 150 }
]

localStorage.setItem("array", JSON.stringify(cart))

let getCart = JSON.parse(localStorage.getItem("array"))

getCart.push({ name: "Monitor", price: 700} )

getCart = getCart.filter(item => item.name !== "Mouse")

let total = getCart.reduce((sum, i) => sum + i.price, 0)

localStorage.setItem("new array", JSON.stringify(getCart))

console.log(getCart)
console.log(totalPrice)