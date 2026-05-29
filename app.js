const STORAGE_KEY = "todoAppUsers";

const loginSection = document.getElementById("login-section");
const todoSection = document.getElementById("todo-section");
const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username-input");
const welcomeText = document.getElementById("welcome-text");
const logoutBtn = document.getElementById("logout-btn");
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");

let currentUser = null;

function loadAllUsers() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : {};
}

function saveAllUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function getUserTodos(username) {
  const users = loadAllUsers();
  return users[username] || [];
}

function saveUserTodos(username, todos) {
  const users = loadAllUsers();
  users[username] = todos;
  saveAllUsers(users);
}

function showLogin() {
  currentUser = null;
  loginSection.classList.remove("hidden");
  todoSection.classList.add("hidden");
  usernameInput.value = "";
  usernameInput.focus();
}

function showTodoApp(username) {
  currentUser = username;
  loginSection.classList.add("hidden");
  todoSection.classList.remove("hidden");
  welcomeText.textContent = `${username}님의 할 일 목록`;
  renderTodos();
  todoInput.focus();
}

function renderTodos() {
  const todos = getUserTodos(currentUser);
  todoList.innerHTML = "";

  if (todos.length === 0) {
    emptyMessage.classList.remove("hidden");
    return;
  }

  emptyMessage.classList.add("hidden");

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " completed" : "");
    li.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = todo.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "삭제";
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

function addTodo(text) {
  const todos = getUserTodos(currentUser);
  todos.push({
    id: Date.now().toString(),
    text: text.trim(),
    completed: false,
  });
  saveUserTodos(currentUser, todos);
  renderTodos();
}

function toggleTodo(id) {
  const todos = getUserTodos(currentUser);
  const todo = todos.find((item) => item.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveUserTodos(currentUser, todos);
    renderTodos();
  }
}

function deleteTodo(id) {
  const todos = getUserTodos(currentUser).filter((item) => item.id !== id);
  saveUserTodos(currentUser, todos);
  renderTodos();
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = usernameInput.value.trim();
  if (username) {
    showTodoApp(username);
  }
});

logoutBtn.addEventListener("click", showLogin);

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (text) {
    addTodo(text);
    todoInput.value = "";
    todoInput.focus();
  }
});
