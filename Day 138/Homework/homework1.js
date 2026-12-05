/*
    დაასრულეთ todo აპლიკაცია , უნდა ქონდეს აბსოლიტურად ყველაფერი რაც გაკვეთილზე გავაკეთეთ --> დამატება , წაშლა , და რაც ყველაზე მთვარარია localstorage
*/

let form = document.querySelector(".form")
let text = document.getElementById("txt")
let butt = document.getElementById("btn")
let div = document.querySelector(".div-box")
let body = document.body
let list = JSON.parse(localStorage.getItem("todo")) || []

function storage() {
    localStorage.setItem("todo", JSON.stringify(list))
}

butt.addEventListener("click", (e) => {
    e.preventDefault()

    let todo = text.value
    list.push(todo)
    storage()
    text.value = ""

    render()
})

function render() {
    div.innerHTML = ""

    list.forEach((i, index) => {
        let box = document.createElement("div")
        box.classList.add("parent-box")

        let p = document.createElement("p")
        p.textContent = i

        let button = document.createElement("button")
        button.textContent = "Delete"

        button.addEventListener("click", () => {
            list.splice(index, 1)
            storage()
            render()
        })

        box.append(p)
        box.append(button)
        div.append(box)
    }
)}

render()