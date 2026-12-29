// The inquiry form. The mailbox isn't set up yet, so nothing is sent: the browser checks the required fields, and
// then the page shows its note that the form doesn't send yet, with the phone number. When the mailbox exists, the sending, a spam
// trap and the confirmation are built here, the CSP gets `form-action 'self'`, and the contact section goes back to the design's line.
const form = document.querySelector<HTMLFormElement>('form[data-inquiry]');
const note = form?.querySelector<HTMLElement>('[data-status]');

if (form && note) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    // `submit` fires only when the browser's own check of the required fields has passed.
    note.hidden = false;
    note.focus();
  });
}
