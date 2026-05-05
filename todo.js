const inputbox = document.getElementById("inputbox");
const tasklist = document.getElementById("tasklist");
const addBtn = document.getElementById("addBtn");

// load from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

window.onload = function () {
    tasks.forEach(task => {
        addTask(task.text, task.completed);
    });
};

// add button click
addBtn.addEventListener("click", () => {
    const text = inputbox.value.trim();
    if (text === "") return;

    tasks.push({ text: text, completed: false });
    saveTasks();

    addTask(text, false);
    inputbox.value = "";
});

function addTask(tasktext, isCompleted = false) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = tasktext;

    if (isCompleted) {
        span.classList.add("completed");
    }

    // complete button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✓";

    completeBtn.addEventListener("click", () => {
        span.classList.toggle("completed");

        // update task in array
        const task = tasks.find(t => t.text === tasktext);
        if (task) task.completed = !task.completed;

        saveTasks();
        celebrationBlast();
    });

    // delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
        li.remove();

        // remove from array
        tasks = tasks.filter(t => t.text !== tasktext);
        saveTasks();
    });

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    tasklist.appendChild(li);
}

// save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// celebration blast
function celebrationBlast() {
    for (let i = 0; i < 30; i++) {
        let confetti = document.createElement("div");

        confetti.classList.add("confetti");
        confetti.style.left = Math.random() * window.innerWidth + "px";

        confetti.style.backgroundColor =
            `hsl(${Math.random() * 360}, 100%, 50%)`;

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 2000);
    }
}