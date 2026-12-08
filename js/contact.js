// Contact page: a support form with a character counter.
const MAX_MESSAGE = 300;

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const message = document.getElementById('contact-message');
  const counter = document.getElementById('char-count');
  const error = document.getElementById('contact-error');
  const done = document.getElementById('contact-success');

  message.maxLength = MAX_MESSAGE;
  const updateCounter = () => { counter.textContent = `${message.value.length} / ${MAX_MESSAGE}`; };
  message.addEventListener('input', updateCounter);
  updateCounter();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    error.textContent = '';
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const subject = document.getElementById('contact-subject').value;

    if (!Validation.isRequired(name)) return (error.textContent = 'Please enter your name.');
    if (!Validation.isEmail(email)) return (error.textContent = 'Please enter a valid email address.');
    if (!subject) return (error.textContent = 'Please choose a subject.');
    if (message.value.trim().length < 10) return (error.textContent = 'Message must be at least 10 characters.');

    form.hidden = true;
    done.hidden = false;
  });
});
