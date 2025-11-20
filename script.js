let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";
let isSorted = false;

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();
    if (text === "") return alert("Write something!");

    tasks.push({
        text: text,
        completed: false,
        date: new Date().toISOString()
    });

    input.value = "";
    saveTasks();
    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let filtered = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filtered.forEach((task, index) => {
        let li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button onclick="editTask(${index})">Edit</button>
            <button onclick="deleteTask(${index})">Delete</button>
        `;

        list.appendChild(li);
    });

    updateCounter();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

function editTask(index) {
    let newText = prompt("Edit task:", tasks[index].text);
    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        saveTasks();
        displayTasks();
    }
}

function setFilter(filterName) {
    currentFilter = filterName;
    displayTasks();
}

function sortTasks() {
    tasks.sort((a, b) => {
        return isSorted
            ? new Date(b.date) - new Date(a.date)
            : new Date(a.date) - new Date(b.date);
    });

    isSorted = !isSorted;
    saveTasks();
    displayTasks();
}

function searchTask() {
    let query = document.getElementById("searchInput").value.toLowerCase();
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks
        .filter(task => task.text.toLowerCase().includes(query))
        .forEach((task, index) => {
            let li = document.createElement("li");
            li.className = task.completed ? "completed" : "";
            li.innerHTML = `
                <span onclick="toggleTask(${index})">${task.text}</span>
                <button onclick="editTask(${index})">Edit</button>
                <button onclick="deleteTask(${index})">Delete</button>
            `;
            list.appendChild(li);
        });
}

function updateCounter() {
    document.getElementById("taskCounter").innerText = tasks.length + " Tasks";
}

displayTasks();
