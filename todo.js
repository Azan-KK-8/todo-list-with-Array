const inputBox = document.getElementById('inputbox');
const addbtn = document.getElementById('addbtn');
const todolist = document.getElementById('todolist');

let EditTodo = null;


let todos = JSON.parse(localStorage.getItem("todos")) || [];

addbtn.addEventListener('click', function () {

  const InputText = inputBox.value.trim();

  if (InputText.length <= 0) {
    alert("Please write something here...");
    return;
  }


  if (addbtn.value === "Edit") {

    let oldText = EditTodo.target.previousElementSibling.innerHTML;
    let index = todos.indexOf(oldText);

    if (index !== -1) {
      todos[index] = InputText;
    }

    EditTodo.target.previousElementSibling.innerHTML = InputText;

    localStorage.setItem("todos", JSON.stringify(todos));

    addbtn.value = "Add";
    inputBox.value = "";
    EditTodo = null;

    return;
  }

  // Create li
  const li = document.createElement("li");

  const p = document.createElement("p");
  p.innerHTML = InputText;
  li.appendChild(p);

  // Edit Button
  const Editbtn = document.createElement("button");
  Editbtn.innerHTML = "Edit";
  Editbtn.classList.add("btn", "Edit");
  li.appendChild(Editbtn);

  // Delete Button
  const Deletebtn = document.createElement("button");
  Deletebtn.innerHTML = "Remove";
  Deletebtn.classList.add("btn", "Delete");
  li.appendChild(Deletebtn);

  todolist.appendChild(li);

  // Add to Array
  todos.push(InputText);

  // Save Array to Local Storage
  localStorage.setItem("todos", JSON.stringify(todos));

  inputBox.value = "";
});

// Edit and Remove Buttons
todolist.addEventListener('click', function (e) {

  // Remove Todo
  if (e.target.innerHTML === "Remove") {

    let li = e.target.parentElement;
    let text = li.children[0].innerHTML;
    let index = todos.indexOf(text);

    if (index !== -1) {
      todos.splice(index, 1);
    }

    localStorage.setItem("todos", JSON.stringify(todos));

    todolist.removeChild(li);
  }

  // Edit Todo
  if (e.target.innerHTML === "Edit") {

    EditTodo = e;

    inputBox.value = e.target.previousElementSibling.innerHTML;

    inputBox.focus();

    addbtn.value = "Edit";
  }
});

// Show Saved Todos
function getLocalTodos() {

  todolist.innerHTML = "";

  todos.forEach(function (todo) {

    const li = document.createElement("li");

    const p = document.createElement("p");
    p.innerHTML = todo;
    li.appendChild(p);

    const Editbtn = document.createElement("button");
    Editbtn.innerHTML = "Edit";
    Editbtn.classList.add("btn", "Edit");
    li.appendChild(Editbtn);

    const Deletebtn = document.createElement("button");
    Deletebtn.innerHTML = "Remove";
    Deletebtn.classList.add("btn", "Delete");
    li.appendChild(Deletebtn);

    todolist.appendChild(li);
  });
}

document.addEventListener('DOMContentLoaded', getLocalTodos);
