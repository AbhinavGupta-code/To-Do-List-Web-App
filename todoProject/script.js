const todoLists = document.querySelector(".todoLists");
const listValue = document.querySelector(".todoValue");
let todoListValue = [];


const getTodoListFromLS = () => {
  return JSON.parse(localStorage.getItem("todoYoutube")) || [];
};


const addTodoListLocalStorage = (todo) => {
  localStorage.setItem("todoYoutube", JSON.stringify(todo));
};


const showTodoList = () => {
  todoLists.innerHTML = ""; 
  todoListValue = getTodoListFromLS();

  todoListValue.forEach((curTodo) => {
    const liElement = document.createElement("li");
    liElement.textContent = curTodo;

    
    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.classList.add("delete-btn");

    liElement.appendChild(delBtn);
    todoLists.appendChild(liElement);
  });
};


const removeTodoList = (e) => {
  if (!e.target.classList.contains("delete-btn")) return;

  const todoText = e.target.parentElement.firstChild.textContent;
  todoListValue = getTodoListFromLS().filter(
    (todo) => todo !== todoText
  );

  addTodoListLocalStorage(todoListValue);
  showTodoList();
};


const addTodoList = (e) => {
  e.preventDefault();

  let newTodo = listValue.value.trim();
  if (newTodo.length === 0) {
    alert("Please enter a task!");
    return;
  }

  todoListValue = getTodoListFromLS();

  if (!todoListValue.includes(newTodo)) {
    todoListValue.push(newTodo);
    addTodoListLocalStorage(todoListValue);
    showTodoList();
  } else {
    alert("Task already exists!");
  }

  listValue.value = "";
};


document.querySelector(".btn").addEventListener("click", addTodoList);
todoLists.addEventListener("click", removeTodoList);


showTodoList();
