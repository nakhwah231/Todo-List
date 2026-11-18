const form = document.getElementById("form")
const input = document.getElementById("input")
const list = document.querySelector("#list")
const sisa = document.getElementById("sisa")

const tasks = []

function addTask(name){
    tasks.push(name)
}

function deleteTask(index) {
    tasks.splice(index, 1)
}

function displayTask(list) {
    list.innerHTML = ""

    tasks.forEach((task, index) => {
        const li = document.createElement("li")
        const button = document.createElement("button")
        button.textContent = "X"
        button.classList.add("hapus")
        
        li.textContent = task
        button.dataset.key = index 
        li.appendChild(button)
        list.appendChild(li)
    })

    sisa.textContent = "Sisa: " + tasks.length + " tugas"
}


form.addEventListener("submit", (event) => {
    event.preventDefault()
    
    const name = input.value.trim()
    addTask(name)
    displayTask(list)
    input.value = ""
})

list.addEventListener("click", (event) => {
    if (event.target.classList.contains("hapus")) {
            const key = Number(event.target.dataset.key)
            deleteTask(key);
    
            displayTask(list); 
        }
})