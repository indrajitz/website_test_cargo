// Scroll-triggered reveal for project cards
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.index
          ? (parseInt(entry.target.dataset.index, 10) - 1) * 80
          : 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.project-card').forEach((card) => {
  revealObserver.observe(card);
});

// Smooth page transitions on nav clicks
document.querySelectorAll('a[href]').forEach((link) => {
  const href = link.getAttribute('href');
  if (
    !href ||
    href.startsWith('#') ||
    href.startsWith('mailto:') ||
    href.startsWith('http') ||
    link.target === '_blank'
  ) return;

  link.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    document.body.style.opacity = '0';
    document.body.style.transform = 'translateY(-6px)';
    setTimeout(() => { window.location.href = href; }, 260);
  });
});
