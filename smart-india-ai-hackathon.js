// Smart India AI hackathon demo interactions. Everything runs locally in this browser.
const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  navLinks.classList.toggle('open', !open);
});
navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  navLinks.classList.remove('open');
}));

// Fade content in as it scrolls into view, with a fallback for older browsers.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Sample assistant replies make the interface interactive without an AI service.
const chatForm = document.querySelector('#chat-form');
const chatInput = document.querySelector('#chat-input');
const chatMessages = document.querySelector('#chat-messages');
const replyFor = (question) => {
  const text = question.toLowerCase();
  if (text.includes('pothole') || text.includes('road')) return 'You can share a road concern using the report form below. Include a nearby landmark so your community can identify the location.';
  if (text.includes('service') || text.includes('local')) return 'Start with your ward office or local civic centre for nearby services. You can also ask neighbours to share trusted local contacts.';
  if (text.includes('water') || text.includes('drain')) return 'For a water or drainage concern, note the street and when you first noticed it, then submit a community report below.';
  return 'Thanks for asking! Try the report form below for a local concern, or ask about roads, water, and neighbourhood services.';
};
function addMessage(text, className) {
  const message = document.createElement('div');
  message.className = `message ${className}`;
  message.textContent = text;
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
function askAssistant(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) return;
  addMessage(cleanQuestion, 'user-message');
  window.setTimeout(() => addMessage(replyFor(cleanQuestion), 'bot-message'), 450);
}
chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  askAssistant(chatInput.value);
  chatInput.value = '';
});
document.querySelectorAll('.suggestions button').forEach((button) => {
  button.addEventListener('click', () => askAssistant(button.dataset.prompt));
});

// This front-end demo confirms the form locally; it does not transmit reports.
const reportForm = document.querySelector('#report-form');
const feedback = document.querySelector('#form-feedback');
reportForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const category = document.querySelector('#issue-type').value;
  const location = document.querySelector('#issue-location').value.trim();
  feedback.textContent = `Thanks — your demo report about ${category.toLowerCase()} near ${location} has been recorded on this page.`;
  feedback.classList.add('visible');
  reportForm.reset();
});
