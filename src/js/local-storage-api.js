// Tasks
function saveTask(task) {
  const tasks = getTasks();
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function initTasks() {
  const tasks = getTasks() ?? [];
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTasks() {
  return JSON.parse(localStorage.getItem('tasks'));
}

function deleteTask(id) {
  const tasks = getTasks();
  localStorage.setItem(
    'tasks',
    JSON.stringify(tasks.filter(task => task.id !== id))
  );
}

// Theme
function setDarkTheme() {
  localStorage.setItem('theme', 'dark');
}
function setLightTheme() {
  localStorage.setItem('theme', 'light');
}
function getTheme() {
  return localStorage.getItem('theme');
}

export default {
  // Tasks
  saveTask,
  initTasks,
  getTasks,
  deleteTask,

  // Theme
  setDarkTheme,
  setLightTheme,
  getTheme,
};
