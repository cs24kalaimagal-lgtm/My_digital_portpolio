document.getElementById('contact-form').addEventListener('submit', function(event) {
  event.preventDefault();

  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  // Simple validation
  if (email && message) {
    alert('Thank you for your message. I will get back to you soon!');
    document.getElementById('contact-form').reset();
  } else {
    alert('Please fill in both fields.');
  }
});
