'use strict';

const menu = document.querySelector('.menu');
const toggle = menu.querySelector('summary');

document.addEventListener('click', event => {
  if (!menu.open || toggle.contains(event.target)) return;
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
});

document.addEventListener('focusin', event => {
  if (!menu.contains(event.target)) menu.open = false;
});

document.addEventListener('keydown', event => {
  if (menu.open && event.key === 'Escape') {
    menu.open = false;
    toggle.focus();
  }
});

matchMedia('(min-width: 901px)').addEventListener('change', () => {
  menu.open = false;
});

// Keep links to the original guide, directory and location useful.
const redirects = new Map([
  ['#fees', '#care'], ['#specialities', '#care'], ['#about', '#dentists'],
  ['#clinic-info', '#location']
]);

function redirectSection() {
  const section = redirects.get(location.hash);
  if (section) location.replace(section);
}
redirectSection();
window.addEventListener('hashchange', redirectSection);

// No health information, tracking, or storage: only the four displayed prompts.
const copyButton = document.querySelector('#copy-questions');
const statusLine = document.querySelector('.status');
const questions = document.querySelector('#question-list');

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  const text = Array.from(questions.children, item => item.textContent).join('\n');
  try {
    await navigator.clipboard.writeText(text);
    statusLine.textContent = 'Copied. Paste into your notes to take along.';
  } catch {
    const selection = window.getSelection();
    selection?.selectAllChildren(questions);
    statusLine.textContent = 'Use your device’s Copy command to save these questions.';
  }
});
