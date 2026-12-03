const taskInput = document.getElementById("taskInput");
const hoursInput = document.getElementById("hours");
const addButton = document.querySelector(".add_button");
const taskList = document.getElementById("task_list");
const markAllButton = document.querySelector(".mark-all-done");
const clearButton = document.querySelector(".clear-completed");
const filterButtons = document.querySelectorAll("nav button");

addButton.addEventListener("click", function() {
    const taskName = taskInput.value.trim();
    const hours = Number(hoursInput.value);

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    if (hours < 0 || hoursInput.value === "") {
        alert("Please enter a valid number of hours!");
        return;
    }

    let difficulty = "";

    if (hours <= 2) {
        difficulty = "easy";
    } else if (hours <= 5) {
        difficulty = "medium";
    } else {
        difficulty = "hard";
    }

    const task = document.createElement("div");
    task.className = "task";

    task.innerHTML = `
        <input type="checkbox">
        <label>${taskName}</label>
        <span class="difficulty ${difficulty}">
            ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} · ${hours}h
        </span>
        <button type="button" class="delete_button">×</button>
    `;

    taskList.appendChild(task);

    taskInput.value = "";
    hoursInput.value = "0";

    updateFooter();
});

markAllButton.addEventListener("click", function() {
    const checkboxes = taskList.querySelectorAll(
        'input[type="checkbox"]'
    );

    checkboxes.forEach(function(checkbox) {
        checkbox.checked = true;
    });

    updateFooter();
});

taskList.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete_button")) {
        event.target.parentElement.remove();
        updateFooter();
    }

    if (event.target.type === "checkbox") {
        updateFooter();
    }
});
clearButton.addEventListener("click", function() {
    const completedTasks = taskList.querySelectorAll(
        'input[type="checkbox"]:checked'
    );

    completedTasks.forEach(function(checkbox) {
        checkbox.parentElement.remove();
    });

    updateFooter();
});

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

        const filter = button.textContent.trim();

        const tasks = taskList.querySelectorAll(".task");

        tasks.forEach(function(task) {
            const checkbox = task.querySelector('input[type="checkbox"]');

            if (filter === "All") {
                task.style.display = "flex";
            } else if (filter === "Pending") {
                task.style.display = checkbox.checked ? "none" : "flex";
            } else if (filter === "Finished") {
                task.style.display = checkbox.checked ? "flex" : "none";
            }
        });
    });
});
function updateFooter() {
    const tasks = taskList.querySelectorAll(".task");

    let remaining = 0;
    let totalHours = 0;

    tasks.forEach(function(task) {
        const checkbox = task.querySelector('input[type="checkbox"]');
        const difficulty = task.querySelector(".difficulty");

        const hours = parseInt(difficulty.textContent.match(/\d+/)[0]);

        totalHours += hours;

        if (!checkbox.checked) {
            remaining++;
        }
    });

    document.querySelector("footer p").textContent =
        remaining + " tasks remaining · " + totalHours + " hours total";
}
taskList.addEventListener("dblclick", function(event) {
    if (event.target.tagName === "LABEL") {

        const newTask = prompt("Edit your task:", event.target.textContent);

        if (newTask !== null && newTask.trim() !== "") {
            event.target.textContent = newTask.trim();
        }
    }
});

updateFooter();