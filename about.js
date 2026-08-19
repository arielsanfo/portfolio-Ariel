// Effet machine à écrire pour le slogan (page À propos)
(function () {
  const el = document.getElementById('sloganText');
  if (!el) return;
  const text = el.getAttribute('data-text') || '';
  let started = false;

  function typeIt() {
    if (started) return;
    started = true;
    let i = 0;
    el.textContent = '';
    const timer = setInterval(() => {
      el.textContent = text.slice(0, i + 1);
      i++;
      if (i >= text.length) {
        clearInterval(timer);
        el.classList.add('done');
      }
    }, 38);
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        typeIt();
        io.disconnect();
      }
    });
  }, { threshold: 0.5 });

  io.observe(el);
})();
