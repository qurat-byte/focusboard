"use strict";

let tasks = [];
let filter = "all";

const countEl = document.getElementById("task-count");
const emptyEl = document.getElementById("empty-state");
const clearBtn = document.getElementById("clear-done");
const filterBtns = document.querySelectorAll(".filter");
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

function createTaskItem(task) {
    const li = document.createElement("li");
    const row = document.createElement("div");
    row.className = "task" + (task.done ? " is-done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Mark "${task.text}" as done`);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "task-delete";
    del.setAttribute("aria-label", `Delete "${task.text}"`);
    del.innerHTML = '<span class="icon" aria-hidden="true">✕</span><span class="label">Delete</span>';
    del.addEventListener("click", () => deleteTask(task.id));

    row.append(checkbox, text, del);
    li.append(row);
    return li;
}


function render() {
    list.replaceChildren(...tasks.map(createTaskItem));
}

function addTask(text) {
    tasks.push({ id: Date.now(), text, done: false });
    render();
}

function toggleTask(id) {
    tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    render();
}

function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    render();
}
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addTask(text);
    input.value = "";
    input.focus();
});

render();