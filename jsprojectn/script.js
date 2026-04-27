let tasks = [];

function renderTasks() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';

  for (let i = 0; i < tasks.length; i++) {
    const li = document.createElement('li');
    li.className = 'taskitem';
    li.innerHTML = `
      <span class="tasktext">${i + 1}. ${tasks[i]}</span>
      <div class="taskactions">
        <button class="editbtn" onclick="editTask(${i})">
          <img src="imagesn/blacknote.svg" alt="Edit"/>
        </button>
        <button class="deletebtn" onclick="deleteTask(${i})">
          <img src="imagesn/greyclear.svg" alt="Delete"/>
        </button>
      </div>
    `;
    list.appendChild(li);
  }
}

function addTask() {
  const input = document.getElementById('taskInput');
  if (input.value.trim() === '') return;
  tasks.push(input.value.trim());
  input.value = '';
  renderTasks();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  renderTasks();
}

function editTask(i) {
  const newText = prompt('Edit task:', tasks[i]);
  if (newText === null) return;
  if (newText.trim() === '') return;
  tasks[i] = newText.trim();
  renderTasks();
}

function sortTasks() {
  tasks.sort();
  renderTasks();
}

document.getElementById('addBtn').addEventListener('click', addTask);
document.getElementById('clearBtn').addEventListener('click', function() {
  document.getElementById('taskInput').value = '';
});
document.getElementById('sortAsc').addEventListener('click', function() {
  tasks.sort(function(a,b) {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
  });
  renderTasks();
});
document.getElementById('sortAsc').addEventListener('mouseover', function() {
  this.querySelector('img').src = 'imagesn/blackup.svg';
});
document.getElementById('sortAsc').addEventListener('mouseout', function() {
  this.querySelector('img').src = 'imagesn/greyup.svg';
});

document.getElementById('sortDesc').addEventListener('click', function() {
  tasks.sort(function(a,b) {
    if(a > b) return -1;
    if(a < b) return 1;
    return 0;
  });
  renderTasks();
});
document.getElementById('sortDesc').addEventListener('mouseover', function() {
  this.querySelector('img').src ='imagesn/blackdown.svg';
});
document.getElementById('sortDesc').addEventListener('mouseout', function() {
  this.querySelector('img').src = 'imagesn/greydown.svg';
});
document.getElementById('taskInput').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') addTask();
});

renderTasks();
