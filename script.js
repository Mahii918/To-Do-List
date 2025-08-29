document.getElementById("add-task-btn").addEventListener("click", function () {
    const taskInput = document.getElementById("task-input");
    const taskText = taskInput.value.trim();
  
    // Validate input is not empty
    if (taskText !== "") {
      const li = document.createElement("li"); // Create new list item
      li.textContent = taskText;               // Set its text
      document.getElementById("task-list").appendChild(li); // Add to list
      taskInput.value = "";                    // Clear input
    }
  });
  