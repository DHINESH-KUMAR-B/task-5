const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage");
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
function displayTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task";
        if (task.completed) {
            li.classList.add("completed");
        }
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => {
            tasks[index].completed = checkbox.checked;
            saveTasks();
        });
        const span = document.createElement("span");
        span.textContent = task.text;
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.addEventListener("click", () => {
            const newTask = prompt("Edit your task:", task.text);
            if (newTask !== null && newTask.trim() !== "") {
                tasks[index].text = newTask.trim();
                saveTasks();
            }
        });
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", () => {
           if (confirm("Are you sure you want to delete this task?")) {
                tasks.splice(index, 1);
                saveTasks();
            }
        });
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);

    });
    totalTasks.textContent = "Total: " + tasks.length;
    const completedCount = tasks.filter(task => task.completed).length;
    completedTasks.textContent = "Completed: " + completedCount;
    emptyMessage.style.display =
    tasks.length === 0 ? "block" : "none";
}
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        errorMessage.textContent = "Please enter a task!";
        return;
    }
   errorMessage.textContent = "";
    tasks.push({
        text: taskText,
        completed: false
    });
    taskInput.value = "";
    saveTasks();
}
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
    displayTasks();
}
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        addTask();
    }
});
displayTasks();