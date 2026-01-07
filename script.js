// Simple contact form submission simulation
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const status = document.getElementById('form-status');

  if (!name || !email || !message) {
    status.textContent = "Please fill out all fields.";
    status.style.color = "red";
  } else {
    status.textContent = "Thank you, " + name + "! Your message has been sent.";
    status.style.color = "green";
    document.getElementById('contactForm').reset();
  }
});
