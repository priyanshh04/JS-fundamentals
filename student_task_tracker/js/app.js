import { fetchTasks } from "./api.js";

import {
    setTasks,
    addTask,
    deleteTask,
    toggleTask,
    filterTasks,
    getStatistics
} from "./taskManager.js";

import {
    renderTasks,
    renderStatistics,
    showMessage
} from "./ui.js";

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const searchInput = document.querySelector("#searchInput");
const filter = document.querySelector("#filter");

// Refresh the user interface
const updateUI = () => {

    const filteredTasks = filterTasks(
        filter.value,
        searchInput.value
    );

    renderTasks(filteredTasks);
    renderStatistics(getStatistics());
};

// Add task event
taskForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        showMessage("Please enter a task.");
        return;
    }

    addTask(title);

    taskInput.value = "";

    updateUI();

    showMessage("Task added successfully!", () => {
        console.log("New task added");
    });
});

// Delete task event
taskList.addEventListener("click", (event) => {

    if (event.target.classList.contains("delete-btn")) {

        const id = Number(event.target.dataset.id);

        deleteTask(id);

        updateUI();

        showMessage("Task deleted successfully.");
    }
});

// Complete task event
taskList.addEventListener("change", (event) => {

    if (event.target.classList.contains("complete-checkbox")) {

        const id = Number(event.target.dataset.id);

        toggleTask(id);

        updateUI();

        showMessage("Task status updated.");
    }
});

// Filter event
filter.addEventListener("change", updateUI);

// Search event
searchInput.addEventListener("input", updateUI);

// Initialize application
const init = () => {

    showMessage("Loading tasks...");

    const addButton = taskForm.querySelector("button");

    addButton.disabled = true;

    fetchTasks()

        .then(data => {

            setTasks(data);

            updateUI();

            showMessage("Tasks loaded successfully.");
        })

        .catch(error => {

            updateUI();

            showMessage(
                "Unable to load tasks. Check your internet connection.",
                null,
                true
            );
        })

        .finally(() => {

            addButton.disabled = false;

            console.log("API request finished.");
        });
};

// Start application
document.addEventListener("DOMContentLoaded", init);