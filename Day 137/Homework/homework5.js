/*
    5)მოცემულია Array:
    let movies = ["Avatar", "Titanic", "Interstellar", "Inception"];


    შეასრულე შემდეგი მოქმედებები:
    1. შეინახე Array LocalStorage-ში movies სახელით.
    2. გამოიყენე JSON.stringify().
    3. მიიღე შენახული Array getItem() მეთოდით.
    4. გამოიყენე JSON.parse(), რათა კვლავ Array მიიღო.
    5. გამოიტანე თითოეული ფილმი კონსოლში for...of ციკლის გამოყენებით.
*/

let movies = ["Avatar", "Titanic", "Interstellar", "Inception"]

localStorage.setItem("movies", JSON.stringify(movies))

let getMovies = JSON.parse(localStorage.getItem("movies"))

for(let i of getMovies) {
    console.log(i)
}