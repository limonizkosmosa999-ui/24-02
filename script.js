const taskInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#taskList');
const storageStatus = document.querySelector('#storageStatus');

let tasks = JSON.parse(localStorage.getItem('todo_list')) || [];
let currentTheme = localStorage.getItem('theme') || 'light';
let lastVisit = localStorage.getItem('lastVisit');

applyTheme();       
updateUI();
showLastVisitInfo();

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    const newTask = {
        id: Date.now(),
        text: text,
        isCompleted: false
    };

    tasks.push(newTask);
    saveAndRefresh();
    taskInput.value = "";
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRefresh();
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.isCompleted = !task.isCompleted;
        saveAndRefresh();
    }
}

function saveAndRefresh() {
    localStorage.setItem('todo_list', JSON.stringify(tasks));
    updateUI();
}

function updateUI() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = task.isCompleted ? 'completed' : '';

        li.innerHTML = `
            <span class="task-text" onclick="toggleTask(${task.id})">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Удалить</button>
        `;

        taskList.appendChild(li);
    });

    const total = tasks.length;
    const completed = tasks.filter(t => t.isCompleted).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    storageStatus.innerHTML = `
        Задач: ${total} <br>
        Выполнено: ${completed} (${percent}%)
    `;
}

function clearStorage() {
    if (confirm("Вы уверены, что хотите очистить список?")) {
        localStorage.removeItem('todo_list');
        localStorage.removeItem('lastVisit');
        tasks = [];
        updateUI();
    }
}


function applyTheme() {
    if (currentTheme == 'dark') {
        document.body.classList.add('dark');
        document.body.classList.remove('light');
    } else {
        document.body.classList.add('light');
        document.body.classList.remove('dark');
    }
}

function toggleTheme() {
    currentTheme = currentTheme == 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
    applyTheme();
}



function showLastVisitInfo() {
    if (lastVisit) {
        const date = new Date(lastVisit);
        const niceDate = date.toLocaleString('ru-RU', {
            dateStyle: 'medium',
            timeStyle: 'short'
        });
        console.log(`Предыдущий визит: ${niceDate}`);
    }
    localStorage.setItem('lastVisit', new Date().toISOString());
}
