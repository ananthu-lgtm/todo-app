const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");


// Add Task
button.addEventListener("click", addTask);


function addTask(){

    const task = input.value.trim();

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.textContent = task;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";

    delBtn.onclick = function(){
        li.remove();
        saveTasks();
    };

    li.appendChild(delBtn);

    list.appendChild(li);

    input.value = "";

    saveTasks();
}


// Save to Local Storage
function saveTasks(){
    localStorage.setItem("tasks", list.innerHTML);
}


// Load Tasks
function loadTasks(){
    list.innerHTML = localStorage.getItem("tasks") || "";
}

loadTasks();
