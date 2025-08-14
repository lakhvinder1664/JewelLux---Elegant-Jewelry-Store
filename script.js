// You can add JavaScript functionality here
document.addEventListener('DOMContentLoaded', function() {
  // Quantity selector functionality
  document.querySelectorAll('.input-group button').forEach(button => {
    button.addEventListener('click', function() {
      const input = this.parentNode.querySelector('input');
      let value = parseInt(input.value);
      
      if (this.textContent === '+' && value < 10) {
        input.value = value + 1;
      } else if (this.textContent === '-' && value > 1) {
        input.value = value - 1;
      }
    });
  });

  // Newsletter form submission
  const newsletterForm = document.querySelector('.newsletter form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      alert(`Thank you for subscribing with ${email}!`);
      this.reset();
    });
  }

  // Contact form submission
  const contactForm = document.querySelector('#contact form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for your message! We will get back to you soon.');
      this.reset();
    });
  }
});