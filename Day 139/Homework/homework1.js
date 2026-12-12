let grid = document.querySelector(".grid-div")
let erase = document.querySelector(".ers")
let color = document.querySelector("input")
let clean = document.querySelector(".cln")

for(let i = 0;i < 144;i++) {
    let pixel = document.createElement("div")
    pixel.className = "pixel-div"
        pixel.addEventListener("click", () => {
        pixel.style.backgroundColor = color.value
    })

    grid.append(pixel)
}

erase.addEventListener("click", () => {
    color.value = "white"
})

clean.addEventListener("click", () => {
    let pixels = document.querySelectorAll(".pixel-div")

    for(let i of pixels) {
        i.style.backgroundColor = "white"
        color.value = "white"
    }
})