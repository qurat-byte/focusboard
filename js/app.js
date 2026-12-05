"use strict";

const store = {
    get(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch {
            return fallback;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            /* ignore: the app still works for this session */
        }
    },
};

let tasks = store.get("focusboard-tasks", []);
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


function visibleTasks() {
    if (filter === "active") return tasks.filter((t) => !t.done);
    if (filter === "done") return tasks.filter((t) => t.done);
    return tasks;
}

function render() {
    const shown = visibleTasks();
    list.replaceChildren(...shown.map(createTaskItem));

    const remaining = tasks.filter((t) => !t.done).length;
    countEl.textContent =
        tasks.length === 0 ? "" : `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;

    const messages = {
        all: "No tasks yet. Add your first one above.",
        active: "Nothing left to do. Nice work.",
        done: "No completed tasks yet.",
    };
    emptyEl.hidden = shown.length > 0;
    emptyEl.textContent = messages[filter];

    clearBtn.hidden = !tasks.some((t) => t.done);

    filterBtns.forEach((btn) =>
        btn.setAttribute("aria-pressed", String(btn.dataset.filter === filter))
    );
}
function persist() {
    store.set("focusboard-tasks", tasks);
    render();
}
function addTask(text) {
    tasks.push({ id: Date.now(), text, done: false });
    persist();
}

function toggleTask(id) {
    tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    persist();
}

function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    persist();
}
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addTask(text);
    input.value = "";
    input.focus();
});
filterBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
        filter = btn.dataset.filter;
        render();
    })
);

clearBtn.addEventListener("click", () => {
    tasks = tasks.filter((t) => !t.done);
    persist();
});
const themeBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
    themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    store.set("focusboard-theme", next);
    applyTheme(next);
});

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(store.get("focusboard-theme", prefersDark ? "dark" : "light"));

render();