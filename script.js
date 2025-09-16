// Select elements
const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const searchInput = document.getElementById("search-input");
const filterStatus = document.getElementById("filter-status");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display tasks
function renderTasks() {
  taskList.innerHTML = "";
  const searchText = searchInput.value.toLowerCase();
  const filter = filterStatus.value;

  tasks.forEach((task, index) => {
    if (
      task.text.toLowerCase().includes(searchText) &&
      (filter === "all" || (filter === "completed" && task.completed) || (filter === "pending" && !task.completed))
    ) {
      const li = document.createElement("li");
      li.className = task.completed ? "completed" : "";

      li.innerHTML = `
        <div class="task-info">
          <span class="task-text">${task.text}</span>
          <span class="task-date">${task.date || ""}</span>
        </div>
        <div class="task-actions">
          <button onclick="toggleComplete(${index})">${task.completed ? "not completed" : "completed"}</button>
          <button onclick="deleteTask(${index})">delete</button>
        </div>
      `;
      taskList.appendChild(li);
    }
  });
}

// Add task
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  const date = taskDate.value;

  if (text === "") return alert("Please enter a task");

  tasks.push({ text, date, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";
  taskDate.value = "";
  renderTasks();
});

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Toggle complete
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Search and filter
searchInput.addEventListener("input", renderTasks);
filterStatus.addEventListener("change", renderTasks);

// Initial render
renderTasks();
