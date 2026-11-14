const form = document.getElementById("form")
const input = document.getElementById("input")
const list = document.querySelector("#list")

const tasks = []

function addTask(name) {
    tasks.push(name)
}

function displayTask() {
    const listTask = addTask()

    list.innerHTML = ""

    listTask.forEach((task) => {
        const li = document.createElement("li")
        li.textContent = task
        list.appendChild(li)
    })
}

form.addEventListener("submit", (event) => {
    const name = input.value.trim()
    addTask(name)
    displayTask(list)
    input.value = ""
})