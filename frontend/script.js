const API = "http://localhost:5000/tasks";

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const error = document.getElementById("error");

const spinner = document.getElementById("spinner");
const toast = document.getElementById("toast");

let filter = "all";


// Toast Notification
function showToast(message) {

  toast.textContent = message;
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 2000);

}


// Load Tasks
async function loadTasks() {

  spinner.style.display = "block";
  error.textContent = "";

  try {

    const res = await fetch(API);
    const result = await res.json();
    const tasks = result.data;

    list.innerHTML = "";

    let total = tasks.length;
    let completed = 0;

    tasks.forEach(task => {

      if (task.completed) completed++;

      // filtering
if (filter === "completed") {
  if (!task.completed) return;
}

if (filter === "pending") {
  if (task.completed) return;
}

      const li = document.createElement("li");

      if (task.completed) {
        li.classList.add("completed");
      }

      li.innerHTML = `
        <span class="task-text">${task.title}</span>

        <div>
          <button onclick="toggleTask(${task.id})">✔</button>
          <button class="edit-btn" onclick="editTask(${task.id}, this)">Edit</button>
          <button onclick="deleteTask(${task.id})">🗑</button>
        </div>
      `;

      list.appendChild(li);

    });


    // Update Counters
    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = total - completed;

  }

  catch (err) {

    error.textContent = "Failed to load tasks";

  }

  spinner.style.display = "none";

}



// Add Task
form.addEventListener("submit", async (e) => {

  e.preventDefault();

  const title = input.value.trim();

  if (!title) return;

  try {

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title })
    });

    input.value = "";
    showToast("Task added");

    loadTasks();

  }

  catch (err) {

    error.textContent = "Failed to add task";

  }

});



// Toggle Task Completion
async function toggleTask(id) {

  try {

    await fetch(`${API}/${id}`, {
      method: "PATCH"
    });

    showToast("Task status updated");

    loadTasks();

  }

  catch {

    error.textContent = "Failed to update task";

  }

}



// Delete Task
async function deleteTask(id) {

  try {

    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    showToast("Task deleted");

    loadTasks();

  }

  catch {

    error.textContent = "Failed to delete task";

  }

}



// Edit Task
async function editTask(id, button){

const li = button.parentElement.parentElement
const textSpan = li.querySelector(".task-text")

const oldText = textSpan.textContent

const input = document.createElement("input")
input.value = oldText

li.replaceChild(input, textSpan)

input.focus()

input.addEventListener("blur", async () => {

const newTitle = input.value.trim()

if(!newTitle){
loadTasks()
return
}

try{

await fetch(`${API}/${id}`,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
title:newTitle
})
})

showToast("Task updated")
loadTasks()

}catch{
error.textContent="Failed to edit task"
}

})

}

// Filter Tasks
function setFilter(type) {

  filter = type;
  loadTasks();

}



// Initial Load
loadTasks();