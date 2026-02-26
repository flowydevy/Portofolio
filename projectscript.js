const cards = document.querySelectorAll('.card');

// assign left/right based on index
cards.forEach((card, i) => {
  card.classList.remove('reveal', 'in', 'delay-1', 'delay-2'); // remove old classes
  if (i % 2 === 0) {
    card.classList.add('slide-left');
  } else {
    card.classList.add('slide-right');
  }
});

// intersection observer for scroll
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => observer.observe(card));