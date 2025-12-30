document.addEventListener('DOMContentLoaded', () => {
    initTimer();
    initDragAndDrop();
    loadTasks();
});

/* --- Pomodoro Timer --- */
let timerInterval;
let timeLeft = 25 * 60; // 25 minutes
let isRunning = false;

function initTimer() {
    const display = document.getElementById('timer');
    const startBtn = document.getElementById('start-timer');
    const resetBtn = document.getElementById('reset-timer');

    startBtn.addEventListener('click', () => {
        if (isRunning) {
            clearInterval(timerInterval);
            startBtn.innerHTML = '<i class="ph ph-play"></i>';
            isRunning = false;
        } else {
            timerInterval = setInterval(() => {
                if (timeLeft > 0) {
                    timeLeft--;
                    updateDisplay();
                } else {
                    clearInterval(timerInterval);
                    alert("Süre bitti! Mola ver.");
                    isRunning = false;
                    startBtn.innerHTML = '<i class="ph ph-play"></i>';
                }
            }, 1000);
            startBtn.innerHTML = '<i class="ph ph-pause"></i>';
            isRunning = true;
        }
    });

    resetBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        timeLeft = 25 * 60;
        updateDisplay();
        startBtn.innerHTML = '<i class="ph ph-play"></i>';
        isRunning = false;
    });

    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        display.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}

/* --- Task List Manager --- */
function initDragAndDrop() {
    const addBtn = document.getElementById('add-task-btn');
    const input = document.getElementById('new-task-input');
    const list = document.getElementById('draggable-list');

    // Add new task to list
    addBtn.addEventListener('click', () => {
        if (input.value.trim() === '') return;
        createDraggableItem(input.value);
        input.value = '';
        saveData();
    });

    // Handle columns (Drop Zones)
    document.querySelectorAll('.day-column').forEach(column => {
        column.addEventListener('dragover', e => {
            e.preventDefault();
            column.style.background = 'rgba(255,255,255,0.05)';
        });

        column.addEventListener('dragleave', () => {
            column.style.background = '';
        });

        column.addEventListener('drop', e => {
            e.preventDefault();
            column.style.background = '';
            const data = e.dataTransfer.getData('text/plain');

            // If dropping from list to calendar
            if (data) {
                const taskCard = document.createElement('div');
                taskCard.className = 'task-card';
                taskCard.innerHTML = `${data} <button class="delete-task">x</button>`;

                // Add delete functionality
                taskCard.querySelector('.delete-task').addEventListener('click', () => {
                    taskCard.remove();
                    saveData();
                });

                column.appendChild(taskCard);
                saveData();
            }
        });
    });
}

function createDraggableItem(text) {
    const list = document.getElementById('draggable-list');
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.draggable = true;
    li.innerHTML = `<span>${text}</span> <i class="ph ph-dots-six-vertical"></i>`;

    // Drag Start
    li.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', text);
    });

    list.appendChild(li);
}

/* --- Local Storage Saving --- */
function saveData() {
    const schedule = {};
    document.querySelectorAll('.day-column').forEach(col => {
        const day = col.dataset.day;
        const tasks = [];
        col.querySelectorAll('.task-card').forEach(card => {
            // Get text without the 'x' button text
            tasks.push(card.firstChild.textContent.trim());
        });
        schedule[day] = tasks;
    });

    localStorage.setItem('yksSchedule', JSON.stringify(schedule));
}

function loadTasks() {
    const saved = localStorage.getItem('yksSchedule');
    if (!saved) return;

    const schedule = JSON.parse(saved);

    Object.keys(schedule).forEach(day => {
        const col = document.querySelector(`.day-column[data-day="${day}"]`);
        if (col && schedule[day]) {
            schedule[day].forEach(taskText => {
                const taskCard = document.createElement('div');
                taskCard.className = 'task-card';
                taskCard.innerHTML = `${taskText} <button class="delete-task">x</button>`;

                taskCard.querySelector('.delete-task').addEventListener('click', () => {
                    taskCard.remove();
                    saveData();
                });

                col.appendChild(taskCard);
            });
        }
    });
}
