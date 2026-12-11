// Smart India AI demo interactions. The report and assistant run locally in the browser.

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navLinks.classList.toggle('open', !isOpen);
});

// Close the mobile menu after someone chooses a page section.
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navLinks.classList.remove('open');
  });
});

// Reveal sections as they enter the viewport, with a fallback for older browsers.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// This is a front-end sample conversation, not a connection to a live AI service.
const chatForm = document.querySelector('#chat-form');
const chatInput = document.querySelector('#chat-input');
const chatMessages = document.querySelector('#chat-messages');

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;

  addMessage(question, 'user-message');
  chatInput.value = '';
  window.setTimeout(() => {
    addMessage('Thanks for asking. This demo assistant is a starting point for exploring local services. Connect an AI API to provide live, location-specific answers.', 'assistant-message');
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 450);
  chatMessages.scrollTop = chatMessages.scrollHeight;
});

function addMessage(text, className) {
  const message = document.createElement('div');
  message.className = `message ${className}`;
  if (className === 'assistant-message') {
    const avatar = document.createElement('span');
    avatar.className = 'message-avatar';
    avatar.textContent = '✳';
    message.append(avatar);
  }
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  message.append(paragraph);
  chatMessages.append(message);
}

// Keep the submitted report on this page as a preview; no server is required.
const reportForm = document.querySelector('#report-form');
const feedback = document.querySelector('#form-feedback');

reportForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!reportForm.reportValidity()) return;

  const formData = new FormData(reportForm);
  const title = formData.get('title').trim();
  const category = formData.get('category');
  const location = formData.get('location').trim();
  feedback.textContent = `Report preview: “${title}” · ${category} · ${location}. Your demo report is ready to share.`;
  feedback.classList.add('visible');
  feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// The dashboard is illustrative, so the city selector gives a clear demo notice.
document.querySelector('#city-select').addEventListener('click', () => {
  const button = document.querySelector('#city-select');
  button.setAttribute('aria-label', 'Dashboard data is a Jaipur demo preview');
  button.title = 'This dashboard preview currently shows sample data for Jaipur.';
});
