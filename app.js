const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const loadBtn = document.getElementById("loadBtn");
const todoList = document.getElementById("todoList");
const infoText = document.getElementById("infoText");

let todos = [];
load();

function load() {
  fetch("https://jsonplaceholder.typicode.com/todos?_limit=1")
    .then((response) => {
      if (!response.ok) throw new Error("서버 통신 에러");
      return response.json();
    })
    .then((data) => {
      const fetchedTodos = data.map((item) => ({
        id: item.id,
        title: item.title,
        completed: item.completed,
      }));
      todos = [...todos, ...fetchedTodos];
      renderTodos(todos);
    })

    .catch((error) => {
      console.error("데이터 로드 실패:", error);
    });
}

addBtn.addEventListener("click", () => {
  const userInput = todoInput.value.trim();
  if (!userInput) return;

  const newTodo = {
    id: Date.now(),
    title: userInput,
    completed: false,
  };
  
  todos = [...todos, newTodo];
  renderTodos(todos);
  todoInput.value = "";
});

todoList.addEventListener("click", (event) => {
  const clickedClassList = event.target.classList;
  const todoId = Number(event.target.dataset.id);
  if (!todoId) return;

  if (clickedClassList.contains("title")) {
    toggleComplete(todoId);
  } else if (clickedClassList.contains("edit-btn")) {
    updateTodo(todoId);
  } else if (clickedClassList.contains("delete-btn")) {
    deleteTodo(todoId);
  }
});

function updateTodo(todoId) {
  const updatedTitle = prompt("새로운 제목을 입력하세요");
  if (updatedTitle) editTodo(todoId, updatedTitle);
}

function toggleComplete(todoId) {
  todos = todos.map((todo) =>
    todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
  );
  renderTodos(todos);
}

function editTodo(todoId, newTitle) {
  todos = todos.map((todo) =>
    todo.id === todoId ? { ...todo, title: newTitle } : todo
  );
  renderTodos(todos);
}

function deleteTodo(todoId) {
  todos = todos.filter((todo) => todo.id !== todoId);
  renderTodos(todos);
}

function renderTodos(todoArray) {
  const listHTML = todoArray
    .map(
      (item) => `
      <li class="${item.completed ? "completed" : ""}">
        <span class="title" data-id="${item.id}">${item.title}</span>
        <button class="edit-btn" data-id="${item.id}">수정</button>
        <button class="delete-btn" data-id="${item.id}">삭제</button>
      </li>
    `
    )
    .join("");

  todoList.innerHTML = listHTML;

  const totalCount = todoArray.length;
  const completedCount = todoArray.filter((todo) => todo.completed).length;
  infoText.textContent = `총 Todo 수: ${totalCount}개 (완료: ${completedCount}개)`;
}