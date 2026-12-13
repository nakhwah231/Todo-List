const form = document.getElementById("form")
const input = document.getElementById("input")
const list = document.querySelector("#list")
const sisa = document.getElementById("sisa")
const filterBox = document.querySelector("#filter")

let tasks = JSON.parse(localStorage.getItem("tasks"))
const text = tasks.map((str)=> str.text)
let filter = "semua"

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(text))
}

function addTask(name){
    tasks.push({ text : name, isDone : false })
    saveTasks()
}

function deleteTask(index) {
    tasks.splice(index, 1)
    saveTasks()
}

function toggleTask(index) {
    tasks[index].isDone = !tasks[index].isDone
    saveTasks()
}

function displayTask() {
    list.innerHTML = ""

    tasks.forEach((task, index) => {
        if (filter === "aktif" && task.isDone) return
        if (filter === "selesai" && !task.isDone) return
        const checkbox = document.createElement("input")
        checkbox.type = "checkbox"
        checkbox.checked = task.isDone
        checkbox.classList.add("centang")
        checkbox.dataset.key = index

        const span = document.createElement("span")
        span.textContent = task.text
        span.classList.toggle("selesai", task.isDone)

        const li = document.createElement("li")
        const button = document.createElement("button")
        button.textContent = "X"
        button.classList.add("hapus")
        button.dataset.key = index 

        li.appendChild(checkbox)
        li.appendChild(span)
        li.appendChild(button)
        list.appendChild(li)
    })

    const belumSelesai = tasks.filter((task) => !task.isDone).length
    sisa.textContent = "Sisa: " + belumSelesai + " tugas"
}


form.addEventListener("submit", (event) => {
    event.preventDefault()
    
    const name = input.value.trim()
    addTask(name)
    displayTask()

    input.value = ""
})

list.addEventListener("click", (event) => {
    if (event.target.classList.contains("hapus")) {
            const key = Number(event.target.dataset.key)
            deleteTask(key);
    
            displayTask(); 
        }
})

list.addEventListener("change", (event) => {
    if (event.target.classList.contains("centang")) {
        toggleTask(Number(event.target.dataset.key))
        displayTask()
    }
})

filterBox.addEventListener("click", (event) => {
    const choice = event.target.dataset.filter
    if (!choice) return 

    filter = choice
    displayTask() 
})

displayTask()