let taskinput = document.getElementById("input-task");
let addbutton = document.getElementById("add-button");
let tasklist = document.getElementById("tasklist");

let tasks = [];

function renderTask() {
    tasklist.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-button");
        deleteButton.addEventListener("click", () => deleteTask(index));

        li.appendChild(deleteButton);
        tasklist.appendChild(li);
    })
}

function addTask() {
    const task = taskinput.value.trim();

    if (task === "") {
    alert("mohon masukan tugas.");
    } else {
    tasks.push(task);

    renderTask();

    taskinput.value = "";
    }
}

addbutton.addEventListener("click", addTask);
taskinput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTask();
}
renderTask();