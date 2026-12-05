"use strict";

let tasks = [];

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

function createTaskItem(task) {
  const li = document.createElement("li");
  const row = document.createElement("div");
  row.className = "task";

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text; // textContent keeps user input safe

  row.append(text);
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

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = "";
  input.focus();
});

render();