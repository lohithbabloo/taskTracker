function getPostBodyData() {
  const taskName = document.getElementById("taskInput").value.trim();
  const description = document.getElementById("taskDescription").value.trim();
  const dueDate = document.getElementById("dueDateInput").value;

  const taskObject = {
    taskTitle: taskName,
    taskDescription: description,
    dueDate: dueDate,
  };

  return taskObject;
}

async function sendTaskToAPI(taskObject) {
  const apiUrl = "http://localhost:8080/tasks/createTask";

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(taskObject),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.text();
    console.log("Task created successfully:", result);
    alert(result);
    clearForm();
    displayTasks(); // ← Refresh task list after adding
    return result;
  } catch (error) {
    console.error("Error sending task:", error);
    alert("Error: " + error.message);
  }
}

async function clearForm() {
  document.getElementById("taskInput").value = "";
  document.getElementById("taskDescription").value = "";
  document.getElementById("dueDateInput").value = "";
}

async function handleAddTask() {
  const taskData = getPostBodyData();
  if (taskData) {
    await sendTaskToAPI(taskData);
  }
}

async function fetchTasksFromAPI() {
  const apiUrl = "http://localhost:8080/tasks";
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const tasks = await response.json();
    return tasks;
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return [];
  }
}

async function displayTasks() {
  const tasks = await fetchTasksFromAPI();
  const taskListDiv = document.getElementById("taskList");
  taskListDiv.innerHTML = "";

  tasks.forEach((task) => {
    const taskItem = document.createElement("div");
    taskItem.className = "task-item";
    const isCompleted = task.status === "COMPLETED";
    taskItem.innerHTML = `
      <h3>${task.taskTitle}</h3>
      <p>${task.taskDescription}</p>
      <p>Due Date: ${new Date(task.dueDate).toLocaleString()}</p>
      <p>Status: ${task.status}</p>
      <div class="task-buttons">
        ${
          !isCompleted
            ? '<button class="complete-btn">Mark as Completed</button>'
            : ""
        }
        ${!isCompleted ? '<button class="editBtn">Edit Task</button>' : ""}
        <button class="delete-btn">Delete Task</button>
      </div>
      <hr>
    `;
    taskListDiv.appendChild(taskItem);

    const completeBtn = taskItem.querySelector(".complete-btn");
    const editBtn = taskItem.querySelector(".editBtn");
    const deleteBtn = taskItem.querySelector(".delete-btn");

    async function markTaskAsCompleted(taskId) {
      const apiUrl = `http://localhost:8080/tasks/completeTask?taskId=${taskId}`;
      try {
        const response = await fetch(apiUrl, {
          method: "POST",
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.text();
        console.log("Task marked as completed successfully:", result);
        alert(result);
        displayTasks();
        return result;
      } catch (error) {
        console.error("Error marking task as completed:", error);
        alert("Error: " + error.message);
      }
    }
    if (completeBtn) {
      completeBtn.addEventListener("click", async () => {
        await markTaskAsCompleted(task.id);
      });
    }

    if (deleteBtn) {
      deleteBtn.addEventListener("click", async () => {
        if (confirm("Delete this task?")) {
          await deleteTask(task.id);
        }
      });
    }

    if (editBtn) {
      editBtn.addEventListener("click", () => {
        taskItem.innerHTML = `
        <h3>Edit Task</h3>
        <input type="text" class="editTaskTitle" value="${task.taskTitle}" />
        <input type="text" class="editTaskDescription" value="${
          task.taskDescription
        }" />
        <input type="datetime-local" class="editDueDate" value="${new Date(
          task.dueDate
        )
          .toISOString()
          .slice(0, 16)}" />
        <div>
          <button class="saveBtn">Save</button>
          <button class="cancelBtn">Cancel</button>
        </div>
      `;

        const saveBtn = taskItem.querySelector(".saveBtn");
        const cancelBtn = taskItem.querySelector(".cancelBtn");

        saveBtn.addEventListener("click", async () => {
          const updatedData = {
            id: task.id,
            taskTitle: taskItem.querySelector(".editTaskTitle").value.trim(),
            taskDescription: taskItem
              .querySelector(".editTaskDescription")
              .value.trim(),
            dueDate: taskItem.querySelector(".editDueDate").value,
            status: task.status,
          };
          await updateTask(updatedData);
        });

        cancelBtn.addEventListener("click", () => {
          displayTasks();
        });
      });
    }
  });
}

window.addEventListener("load", () => {
  displayTasks();
});

async function updateTask(updatedData) {
  const apiUrl = "http://localhost:8080/tasks/updateTask";

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.text();
    console.log("Task updated successfully:", result);
    alert(result);
    displayTasks();
    return result;
  } catch (error) {
    console.error("Error updating task:", error);
    alert("Error: " + error.message);
  }
}

async function deleteTask(taskId) {
  const apiUrl = `http://localhost:8080/tasks/deleteTask?taskId=${taskId}`;
  try {
    const response = await fetch(apiUrl, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.text();
    console.log("Task deleted successfully:", result);
    alert(result);
    displayTasks();
    return result;
  } catch (error) {
    console.error("Error deleting task:", error);
    alert("Error: " + error.message);
  }
}
