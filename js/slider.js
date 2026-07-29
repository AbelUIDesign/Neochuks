function initSlider() {
  const slider = document.getElementById('heroSlider');
  const slides = slider.querySelectorAll('.slide');
  const dots = slider.querySelectorAll('.slide-dots button');
  let cur = 0;
  let timer;

  function showSlide(i) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[i].classList.add('active');
    dots[i].classList.add('active');
    cur = i;
  }

  function nextSlide() { showSlide((cur + 1) % slides.length); }

  function startTimer() { timer = setInterval(nextSlide, 4500); }
  function stopTimer() { clearInterval(timer); }

  dots.forEach(d => d.addEventListener('click', () => showSlide(parseInt(d.dataset.i))));

  slider.addEventListener('mouseenter', stopTimer);
  slider.addEventListener('mouseleave', startTimer);

  // touch swipe
  let x0 = 0;
  slider.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; stopTimer(); }, { passive: true });
  slider.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) showSlide((cur + (dx < 0 ? 1 : -1) + slides.length) % slides.length);
    startTimer();
  }, { passive: true });

  startTimer();
}
