// Run the script only after the full HTML document has loaded
document.addEventListener("DOMContentLoaded", () => {
    // Get references to the input field, button, and task list container
    const todoInput = document.getElementById("todo-input");  
    const addTaskButton = document.getElementById("add-task-btn");
    const todoList = document.getElementById("todo-list");

    // Load tasks from localStorage or initialize as empty array if none exist
    let taskArray = JSON.parse(localStorage.getItem("tasks")) || [];

    // Render all saved tasks on page load
    taskArray.forEach((task) => renderTask(task));

    // Handle task addition when "Add Task" button is clicked
    addTaskButton.addEventListener("click", () => {
        const taskText = todoInput.value.trim(); // Get input and remove whitespace

        // Ignore if input is empty
        if (taskText === "") return;

        // Create a new task object
        const newTask = {
            id: Date.now(),       // Unique ID using timestamp
            text: taskText,       // Task description
            completed: false      // Initially not completed
        };

        // Add new task to array and update storage and UI
        taskArray.push(newTask);
        saveTasks();
        renderTask(newTask);

        // Clear the input field after adding the task
        todoInput.value = "";
    });

    // Function to render a task to the DOM(3)
    function renderTask(task) {
        const li = document.createElement("li"); // Create list item for task
        li.setAttribute("data-id", task.id);     // Attach task ID to the element

        // Apply "completed" class if task is already marked done
        if (task.completed) li.classList.add("completed");

        // Set HTML content of the list item (text + delete button)
        li.innerHTML = `
            <span>${task.text}</span>
            <button>delete</button>
        `;

        // Toggle completed status when list item is clicked (except on button)
        li.addEventListener("click", (e) => {
            if (e.target.tagName === "BUTTON") return; // Skip toggle on delete
            task.completed = !task.completed;          // Flip completed state
            li.classList.toggle("completed");          // Update class visually
            saveTasks();                               // Save to localStorage
        });

        // Handle delete button click
        li.querySelector("button").addEventListener("click", (e) => {
            e.stopPropagation(); // Prevent task toggle from also firing buublin g to the parent element
            taskArray = taskArray.filter((t) => t.id !== task.id); // Remove from array
            li.remove();           // Remove from DOM
            saveTasks();          // Update storage
        });

        // Append the new task to the list in the DOM
        todoList.appendChild(li);
    }

    // Function to save taskArray to localStorage(2)
    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(taskArray));
    }
 
    // Tasks are automatically saved whenever added, deleted, or toggled
});
