/*
    7)let user = {
    name: "Nika",
    age: 20,
    city: "Batumi",
    profession: "Developer"
};


    შეასრულე:
    1. შეინახე Object LocalStorage-ში.
    2. გამოიყენე JSON.stringify().
    3. მიიღე ინფორმაცია და გარდაქმენი Object-ად JSON.parse()-ის გამოყენებით.
    4. შეცვალე მომხმარებლის ასაკი 21-ით.
    5. განახლებული Object კვლავ შეინახე LocalStorage-ში.
    6. დაბეჭდე მომხმარებლის ყველა ინფორმაცია.
*/

let user = {
    name: "Nika",
    age: 20,
    city: "Batumi",
    profession: "Developer"
}

localStorage.setItem("object", JSON.stringify(user))

let getUser = JSON.parse(localStorage.getItem("object"))

getUser.age = 21

localStorage.setItem("new object", JSON.stringify(getUser))

console.log(getUser)