const newTodoInput = document.getElementById("newTodo");
const addTodoBtn = document.getElementById("addTodo");
const todoList = document.getElementById("todoList");
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Theme toggle
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  body.classList.toggle("light");
  themeToggle.textContent = body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

// Add todo
addTodoBtn.addEventListener("click", addTodo);
newTodoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});

function addTodo() {
  const todoText = newTodoInput.value.trim();
  if (!todoText) return;

  const li = document.createElement("li");
  li.textContent = todoText;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => li.remove());

  li.appendChild(deleteBtn);
  todoList.appendChild(li);

  newTodoInput.value = "";
}
