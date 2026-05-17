/*
  Створи список справ.
  На сторінці є два інпути які має вводиться назва і текст задачі.
  Після натискання на кнопку "Add" завдання додається до списку #task-list.

  У кожної картки має бути кнопка "Delete", щоб можна було
  прибрати завдання зі списку.
  Список із завданнями має бути доступним після перезавантаження сторінки.

  Розмітка картки задачі
e
*/
import refs from './js/refs';
import localStorageApi from './js/local-storage-api';
import { handleAddTask, handleDeleteTask } from './js/tasks';
import { insertMultipleTaskMarkups } from './js/render-tasks';
import { handleThemeToggle } from './js/theme-switcher';
import { initTheme } from './js/theme-switcher';

initTheme();
localStorageApi.initTasks();
insertMultipleTaskMarkups(localStorageApi.getTasks());

refs.taskFormEl.addEventListener('submit', handleAddTask);
refs.taskListEl.addEventListener('click', handleDeleteTask);
refs.changeTheme.addEventListener('click', handleThemeToggle);
