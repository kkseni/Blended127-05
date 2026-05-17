import localStorageApi from './local-storage-api';
import { nanoid } from 'nanoid';
import { insertTaskMarkup } from './render-tasks';

export function handleAddTask(event) {
  event.preventDefault();

  const { taskName, taskDescription } = event.target.elements;

  const task = {
    id: nanoid(),
    name: taskName.value.trim(),
    description: taskDescription.value.trim(),
  };

  localStorageApi.saveTask(task);
  insertTaskMarkup(task);

  event.target.reset();
}

export function handleDeleteTask(event) {
  if (event.target.nodeName !== 'BUTTON') {
    return;
  }
  const taskEl = event.target.parentElement;
  const deleteTaskId = taskEl.dataset.id;

  taskEl.remove();
  localStorageApi.deleteTask(deleteTaskId);
}
