
let tasks= [];

const inputElement = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');


addBtn.addEventListener('click', addTask);


//Boton que agrega las tareas
function addTask() {
  const title = inputElement.value.trim();
  if (title === "") return;

  const newTask = {
    id: Date.now(),
    title: title,
    completed: false
  };

  tasks = [...tasks, newTask];

  inputElement.value = "";
  render();
}

function toggleComplete(id){
    tasks = tasks.map(task =>
        task.id === id
        ? {...task, completed: !task.completed}
        : task
    );
    render();
}

function deleteTask(id){
    tasks = tasks.filter(task => task.id !== id);
    render();
}


function render() {
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const div = document.createElement("div");
    div.className = "task";
    if (task.completed) div.classList.add("completed");

    div.innerHTML = `
      <span>${task.title}</span>
      <div>
        <button onclick="toggleComplete(${task.id})">Completar</button>
        <button onclick="deleteTask(${task.id})">Eliminar</button>
      </div>
    `;

  taskList.appendChild(div);
  });
}

window.toggleComplete = toggleComplete;
window.deleteTask = deleteTask;
