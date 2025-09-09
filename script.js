const addBtn = document.getElementById("add-task-btn");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
// Function to add task
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }
    // Create <li> element
    const li = document.createElement("li");
    li.innerText = taskText;

      // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = " ";
    deleteBtn.style.marginLeft = "10px";

    // Delete functionality
    deleteBtn.addEventListener("click", () => {
    taskList.removeChild(li);
    });
    // Append button to li
    li.appendChild(deleteBtn);
    
    // Add li to ul
    taskList.appendChild(li);

    // Clear input field
      taskInput.value = "";
    }

    // Add event listener for button
    addBtn.addEventListener("click", addTask);

    // Also allow pressing "Enter" key to add task
    taskInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        addTask();
      }
    });
