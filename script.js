let tasks = [];

document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
  const taskText = document.getElementById("taskInput").value.trim();
  const taskDateTime = document.getElementById("dateTimeInput").value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    id: Date.now(),
    text: taskText,
    datetime: taskDateTime,
    completed: false
  };

  tasks.push(task);
  document.getElementById("taskInput").value = "";
  document.getElementById("dateTimeInput").value = "";
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const dateHTML = task.datetime
      ? `<div class="date-time">📅 ${task.datetime}</div>`
      : "";

    li.innerHTML = `
      <span>${task.text}</span>
      ${dateHTML}
      <div class="task-actions">
        <button class="complete-btn" onclick="toggleComplete(${task.id})">
          ${task.completed ? "Undo" : "Complete"}
        </button>
        <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function toggleComplete(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    renderTasks();
  }
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  const newText = prompt("Edit your task:", task.text);
  const newDate = prompt("Edit date/time (YYYY-MM-DDTHH:MM):", task.datetime);

  if (newText !== null && newText.trim() !== "") task.text = newText;
  if (newDate !== null) task.datetime = newDate;

  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}
