import { createMarkupTask } from './markup-tasks';
import refs from './refs';

export function insertTaskMarkup(markup) {
  refs.taskListEl.insertAdjacentHTML('beforeend', createMarkupTask(markup));
}

export function insertMultipleTaskMarkups(markups) {
  refs.taskListEl.insertAdjacentHTML(
    'beforeend',
    markups.map(markup => createMarkupTask(markup)).join(' ')
  );
}
