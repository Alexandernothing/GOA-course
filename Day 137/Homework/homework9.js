/* 
    9)let students = [
        { name: "Nika", score: 85 },
        { name: "Gio", score: 92 },
        { name: "Ana", score: 78 },
        { name: "Mariam", score: 95 }
    ];


    შეასრულე:
    1. შეინახე სტუდენტების Array LocalStorage-ში.
    2. მიიღე შენახული ინფორმაცია და გარდაქმენი Array-ად.
    3. დაამატე ახალი სტუდენტი: { name: "Luka", score: 88 }.
    4. შეცვალე ანას ქულა 90-ით.
    5. განახლებული Array შეინახე LocalStorage-ში.
    6. გამოიტანე ყველა სტუდენტის სახელი და ქულა.
*/

let students = [
    { name: "Nika", score: 85 },
    { name: "Gio", score: 92 },
    { name: "Ana", score: 78 },
    { name: "Mariam", score: 95 }
]

localStorage.setItem("array", JSON.stringify(students))

let getStudents = JSON.parse(localStorage.getItem("array"))

getStudents.push({ name: "Luka", score: 88 })

let ana = getStudents.find(student => student.name === "Ana")
ana.score = 90

localStorage.setItem("new array", JSON.stringify(getStudents))

for(let i of getStudents) {
    console.log(i)
}