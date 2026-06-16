const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const signupForm = document.getElementById('signupForm');
const formNote = document.getElementById('formNote');

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formNote.textContent = 'Merci ! Vous recevrez le programme détaillé par email très bientôt.';
  signupForm.reset();
});
