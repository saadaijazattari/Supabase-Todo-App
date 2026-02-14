
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const leftDiv = document.createElement("div");
    leftDiv.className = "task-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(index));

    const span = document.createElement("span");
    span.textContent = task.todo;
    if (task.completed) span.classList.add("completed");

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", () => deleteTask(index));

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    li.appendChild(leftDiv);
    li.appendChild(delBtn);

    taskList.appendChild(li);
  });
}


async function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (!text) return alert("Please enter a task.");
  const newTask={ todo:text, iscompleted: false }

  tasks.push(newTask);
  console.log(tasks);
  
  // add task to supabase
  
  input.value = "";

  // saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  // saveTasks();
  renderTasks();
}

renderTasks();

addBtn.addEventListener('click',addTask)

