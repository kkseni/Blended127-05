import localStorageApi from './local-storage-api';

export function handleThemeToggle() {
  if (document.body.classList.contains('theme-dark')) {
    localStorageApi.setLightTheme();
    document.body.classList.add('theme-light');
    document.body.classList.remove('theme-dark');
  } else {
    localStorageApi.setDarkTheme();
    document.body.classList.add('theme-dark');
    document.body.classList.remove('theme-light');
  }
}

export function initTheme() {
  if (localStorageApi.getTheme() === 'dark') {
    document.body.classList.add('theme-dark');
    document.body.classList.remove('theme-light');
  } else {
    document.body.classList.add('theme-light');
    document.body.classList.remove('theme-dark');
  }
}
