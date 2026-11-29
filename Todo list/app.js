const form = document.getElementById("form")
const input = document.getElementById("input")
const list = document.querySelector("#list")
const sisa = document.getElementById("sisa")
const filterBox = document.querySelector("#filter")

const tasks = []
let filter = "semua"

function addTask(name){
    tasks.push({ text : name, boolean : false })
}

function deleteTask(index) {
    tasks.splice(index, 1)
}

function toggleTask(index) {
    tasks[index].boolean = !tasks[index].boolean
}

function displayTask() {
    list.innerHTML = ""

    tasks.forEach((task, index) => {
        if (filter === "aktif" && task.boolean) return
        if (filter === "selesai" && !task.boolean) return
        const checkbox = document.createElement("input")
        checkbox.type = "checkbox"
        checkbox.checked = task.boolean
        checkbox.classList.add("centang")
        checkbox.dataset.key = index

        const done = document.createElement("done")
        done.textContent = task.text
        done.classList.toggle("selesai", task.boolean)

        const li = document.createElement("li")
        const button = document.createElement("button")
        button.textContent = "X"
        button.classList.add("hapus")
        button.dataset.key = index 

        li.appendChild(checkbox)
        li.appendChild(done)
        li.appendChild(button)
        list.appendChild(li)
    })

    const belumSelesai = tasks.filter((task) => !task.boolean).length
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