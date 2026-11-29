const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealItems = document.querySelectorAll('.reveal');
if (!reducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const scrollCat = document.querySelector('#scrollCat');
const updateCat = () => {
  if (!scrollCat) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? window.scrollY / max : 0;
  scrollCat.style.top = `${Math.min(100, Math.max(0, progress * 100))}%`;
  scrollCat.style.transform = `translate(-50%, -50%) rotate(${progress * 16 - 8}deg)`;
};
updateCat();
window.addEventListener('scroll', updateCat, { passive: true });

document.querySelectorAll('.work-card, .note-card').forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    if (reducedMotion || window.innerWidth < 720) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg) translateY(-4px)`;
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
});
