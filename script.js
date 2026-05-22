let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

function renderTasks(filter = "all"){

    const taskList =
    document.getElementById("taskList");

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(filter === "active"){

        filteredTasks =
        tasks.filter(task => !task.completed);

    }

    if(filter === "completed"){

        filteredTasks =
        tasks.filter(task => task.completed);

    }

    filteredTasks.forEach((task,index)=>{

        const li =
        document.createElement("li");

        if(task.completed){

            li.classList.add("completed");

        }

        li.innerHTML = `

        <span onclick="toggleTask(${index})">
            ${task.text}
        </span>

        <div class="task-buttons">

            <button onclick="editTask(${index})">
                Edit
            </button>

            <button onclick="deleteTask(${index})">
                Delete
            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

}

function addTask(){

    const input =
    document.getElementById("taskInput");

    const text = input.value.trim();

    if(text === "") return;

    tasks.push({

        text:text,
        completed:false

    });

    saveTasks();

    renderTasks();

    input.value = "";

}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();

}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();

    renderTasks();

}

function editTask(index){

    const newTask =
    prompt(
        "Edit Task",
        tasks[index].text
    );

    if(newTask !== null){

        tasks[index].text = newTask;

        saveTasks();

        renderTasks();

    }

}

function filterTasks(type){

    renderTasks(type);

}

renderTasks();