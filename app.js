console.log("app.js loaded");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
  const title = document.getElementById("taskTitle").value;
  const status = document.getElementById("taskStatus").value;
  const priority = document.getElementById("taskPriority").value;

  if (!title) {
    alert("Enter a task title");
    return;
  }

  const task = {
    id: Date.now(),
    title: title,
    status: status,
    priority: priority
  };

  tasks.push(task);
  saveTasks();
  renderTasks();

  document.getElementById("taskTitle").value = "";
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const backlog = document.getElementById("backlog");
  const inProgress = document.getElementById("in-progress");
  const done = document.getElementById("done");

  if (!backlog || !inProgress || !done) {
    console.error("Missing columns in HTML");
    return;
  }

  backlog.innerHTML = "";
  inProgress.innerHTML = "";
  done.innerHTML = "";

  tasks.forEach(task => {
    const card = document.createElement("div");
    card.className = "task-card";
    card.draggable = true;

    card.innerHTML = `
      <h3>${task.title}</h3>
      <p>Priority: ${task.priority}</p>
      <button onclick="deleteTask(${task.id})">Delete</button>
    `;

    card.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", task.id);
    });

    const column = document.getElementById(task.status);
    if (column) {
      column.appendChild(card);
    }
  });
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

// Drag & drop
document.querySelectorAll(".task-list").forEach(col => {
  col.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  col.addEventListener("drop", (e) => {
    e.preventDefault();

    const taskId = e.dataTransfer.getData("text/plain");

    tasks = tasks.map(task => {
      if (task.id == taskId) {
        return { ...task, status: col.id };
      }
      return task;
    });

    saveTasks();
    renderTasks();
  });
});

renderTasks();