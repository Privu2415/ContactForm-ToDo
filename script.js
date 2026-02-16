
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleBtn.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});


const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){
    e.preventDefault();

    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const successMsg = document.getElementById("successMsg");

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMsg.textContent = "";

    if(name.value.trim() === ""){
        nameError.textContent = "Name is required";
        valid = false;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.value.match(emailPattern)){
        emailError.textContent = "Invalid email format";
        valid = false;
    }

    if(message.value.trim().length < 10){
        messageError.textContent = "Message must be at least 10 characters";
        valid = false;
    }

    if(valid){
        successMsg.textContent = "Form Submitted Successfully!";
        form.reset();
    }
});



let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks(){
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task;

        const btnDiv = document.createElement("div");
        btnDiv.classList.add("task-buttons");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editTask(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTask(index);

        btnDiv.appendChild(editBtn);
        btnDiv.appendChild(deleteBtn);

        li.appendChild(btnDiv);
        taskList.appendChild(li);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(){
    const taskInput = document.getElementById("taskInput");
    if(taskInput.value.trim() === "") return;

    tasks.push(taskInput.value.trim());
    taskInput.value = "";
    renderTasks();
}

function deleteTask(index){
    tasks.splice(index,1);
    renderTasks();
}

function editTask(index){
    const newTask = prompt("Edit Task:", tasks[index]);
    if(newTask !== null && newTask.trim() !== ""){
        tasks[index] = newTask.trim();
        renderTasks();
    }
}

renderTasks();
