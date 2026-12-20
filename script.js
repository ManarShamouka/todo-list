const addForm = document.getElementById("add-form");
const taskInput = document.getElementById("task-input");
const filterInput = document.getElementById("filter-input");
const counterText = document.getElementById("counter");
const taskList = document.getElementById("task-list");

// Source of truth for all tasks
let tasks = [];
let nextId = 1;

function deleteTask(idToDelete) {
  tasks = tasks.filter(function (task) {
    return task.id !== idToDelete;
  });

  renderList();
}

function renderList() {
  const query = filterInput.value.trim().toLowerCase();
  const visibleTasks = [];

  for (let i = 0; i < tasks.length; i++) {
    const currentTask = tasks[i];
    const normalizedText = currentTask.text.toLowerCase();

    if (normalizedText.includes(query)) {
      visibleTasks.push(currentTask);
    }
  }

  // Clear old items so they do not duplicate on re-render
  taskList.innerHTML = "";

  if (visibleTasks.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-message";

    if (tasks.length === 0) {
      emptyItem.textContent = "No tasks yet. Add your first task above.";
    } else {
      emptyItem.textContent = "No matching tasks found.";
    }

    taskList.appendChild(emptyItem);
  } else {
    for (let i = 0; i < visibleTasks.length; i++) {
      const task = visibleTasks[i];

      const listItem = document.createElement("li");
      listItem.className = "task-item";

      const textSpan = document.createElement("span");
      textSpan.className = "task-text";
      textSpan.textContent = task.text;

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "delete-btn";
      deleteBtn.textContent = "Delete";

      deleteBtn.addEventListener("click", function () {
        deleteTask(task.id);
      });

      listItem.appendChild(textSpan);
      listItem.appendChild(deleteBtn);
      taskList.appendChild(listItem);
    }
  }

  const unit = tasks.length === 1 ? "task" : "tasks";

  if (query === "") {
    counterText.textContent = "Total: " + tasks.length + " " + unit;
  } else {
    counterText.textContent =
      "Showing " + visibleTasks.length + " of " + tasks.length + " " + unit;
  }
}

addForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = taskInput.value.trim();

  if (text === "") {
    return;
  }

  const newTask = {
    id: nextId,
    text: text,
  };

  nextId = nextId + 1;
  tasks.push(newTask);

  taskInput.value = "";
  taskInput.focus();

  renderList();
});

filterInput.addEventListener("input", renderList);

renderList();