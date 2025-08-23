    const taskInput = document.getElementById("task-input");
    const dueDateInput = document.getElementById("due-date");
    const addBtn = document.getElementById("add-btn");
    const taskList = document.getElementById("task-list");
    const toast = document.getElementById("toast");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let currentFilter = "all"; // all | pending | done

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2000);
    }

    function save() {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function render() {
  taskList.innerHTML = "";
  let filteredTasks = tasks;

  if (currentFilter === "pending") {
    filteredTasks = tasks.filter(task => !task.done);
  } else if (currentFilter === "done") {
    filteredTasks = tasks.filter(task => task.done);
  }

  if (filteredTasks.length === 0) {
    const emptyMsg = document.createElement("li");
    emptyMsg.textContent = " No task found";
    emptyMsg.style.textAlign = "center";
    emptyMsg.style.color = "gray";
    emptyMsg.style.fontStyle = "italic";
    taskList.appendChild(emptyMsg);
    return;
  }

  filteredTasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.className = task.done ? "done" : "";

    li.innerHTML = `
      <span>${task.text} ${task.dueDate ? `<small>📅 ${task.dueDate}</small>` : ""}</span>
      <div class="actions">
        <button onclick="toggleDone(${i})">✔</button>
        <button onclick="del(${i})">❌</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}


    function toggleDone(i) {
      tasks[i].done = !tasks[i].done;
      save();
      render();
    }

    function del(i) {
      tasks.splice(i, 1);
      save();
      render();
      showToast("Task deleted ❌");
    }

    addBtn.addEventListener("click", () => {
      const text = taskInput.value.trim();

      if (text.length === 0) {
        taskInput.classList.add("shake");
        showToast("⚠️ Isi dulu task-nya!");
        setTimeout(() => taskInput.classList.remove("shake"), 500);
        return;
      }

      tasks.push({ text, dueDate: dueDateInput.value, done: false });
      save();
      render();

      taskInput.value = "";
      dueDateInput.value = "";
      showToast("Task added ✅");
    });

    // filter buttons
    document.getElementById("filter-all").addEventListener("click", () => {
      currentFilter = "all"; render();
    });
    document.getElementById("filter-pending").addEventListener("click", () => {
      currentFilter = "pending"; render();
    });
    document.getElementById("filter-done").addEventListener("click", () => {
      currentFilter = "done"; render();
    });

    render();