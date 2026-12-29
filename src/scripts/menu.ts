// Enhancement for the header's <details> menu (phones): Escape closes it and returns focus to the toggle, a click outside closes
// it, and choosing a link closes it. <details> itself tells assistive technology whether it is open; without JavaScript the
// menu still opens and closes.
const menu = document.querySelector<HTMLDetailsElement>('details[data-menu]');
if (menu) {
  const summary = menu.querySelector<HTMLElement>('summary');
  const close = (focus: boolean) => {
    if (!menu.open) return;
    menu.open = false;
    if (focus) summary?.focus();
  };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close(true);
  });
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target as Node)) close(false);
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => close(false)));
}
