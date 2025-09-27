const taskList = document.getElementById('taskList');

function addTask() {
  const name = document.getElementById('taskName').value.trim();
  const date = document.getElementById('taskDate').value;

  if (!name || !date) {
    alert('Por favor, completa el nombre y la fecha de la tarea.');
    return;
  }

  const task = document.createElement('div');
  task.className = 'task';

  task.innerHTML = `
    <div class="info">
      <p><strong>Tarea:</strong> ${name}</p>
      <p><strong>Fecha:</strong> ${date}</p>
    </div>
    <div class="actions">
      <button class="in-progress" onclick="markInProgress(this)">En Proceso</button>
      <button class="completed-btn" onclick="markCompleted(this)">Finalizar</button>
      <button class="delete-btn" onclick="deleteTask(this)">Eliminar</button>
    </div>
  `;

  taskList.appendChild(task);

  // Limpiar campos
  document.getElementById('taskName').value = '';
  document.getElementById('taskDate').value = '';
}

function markInProgress(button) {
  const task = button.closest('.task');
  task.classList.remove('completed');
  task.style.borderLeftColor = '#f1c40f';
  task.style.backgroundColor = '#fffbe6';
}

function markCompleted(button) {
  const task = button.closest('.task');
  task.classList.add('completed');
  task.style.borderLeftColor = '#2ecc71';
  task.style.backgroundColor = '#ecf9f1';
}

function deleteTask(button) {
  const task = button.closest('.task');
  task.remove();
}
