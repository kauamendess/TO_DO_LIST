// Carregar tarefas ao iniciar
document.addEventListener("DOMContentLoaded", loadTasks);

function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = getTasks();
  tasks.forEach((task) => addTaskToDOM(task));
}

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") return;

  addTaskToDOM(taskText);

  const tasks = getTasks();
  tasks.push(taskText);
  saveTasks(tasks);

  input.value = "";
}

function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.textContent = task;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "X";
  removeBtn.onclick = () => removeTask(task, li);

  li.appendChild(removeBtn);
  document.getElementById("taskList").appendChild(li);
}

function removeTask(task, element) {
  element.remove();

  let tasks = getTasks();
  tasks = tasks.filter((t) => t !== task);
  saveTasks(tasks);
}

function clearTasks() {
  localStorage.removeItem("tasks");
  document.getElementById("taskList").innerHTML = "";
}
