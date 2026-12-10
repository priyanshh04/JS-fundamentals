// Display tasks
export const renderTasks = (tasks) => {

    const container = document.querySelector("#taskList");

    container.innerHTML = "";

    if (tasks.length === 0) {
        container.textContent = "No tasks found.";
        return;
    }

    tasks.forEach(({ id, title, completed }) => {

        const task = document.createElement("div");

        task.className = completed
            ? "task completed"
            : "task";

        task.innerHTML = `
            <input type="checkbox"
                   class="complete-checkbox"
                   data-id="${id}"
                   ${completed ? "checked" : ""}>

            <span class="task-title"></span>

            <span class="status">
                ${completed ? "Completed" : "Pending"}
            </span>

            <button class="delete-btn" data-id="${id}">
                Delete
            </button>
        `;

        task.querySelector(".task-title").textContent = title;

        container.appendChild(task);
    });
};

// Display statistics
export const renderStatistics = ({
    total, completed, pending, percentage
}) => {

    document.querySelector("#total").textContent = total;

    document.querySelector("#completed").textContent = completed;

    document.querySelector("#pending").textContent = pending;

    document.querySelector("#percentage").textContent =
        `${percentage}%`;

    document.querySelector("#progress").style.width =
        `${percentage}%`;
};

// Display notification using a callback
export const showMessage = (message, callback, isError = false) => {

    const element = document.querySelector("#message");

    element.textContent = message;
    element.classList.toggle("error", isError);

    if (typeof callback === "function") {
        callback();
    }
};