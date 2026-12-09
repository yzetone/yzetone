// Yuval Zetone portfolio, shared script.
// 1. Shows today's date and the time in New York in the footer.
// 2. Keeps links to projects without a page yet from jumping to the top.
// 3. Stops looping videos for visitors who ask for less motion.
// 4. Lines up a case study's discipline with the Work / About links in the header.
// 5. On phones, an arrow under the home grid shows there are more projects.

(function () {
  // 1. Date and time
  var zone = { timeZone: 'America/New_York' };
  var dateEl = document.getElementById('date');
  var clockEl = document.getElementById('clock');

  function tick() {
    var now = new Date();
    if (dateEl) dateEl.textContent = now.toLocaleDateString('en-US', Object.assign({ month: 'long', day: '2-digit', year: 'numeric' }, zone));
    if (clockEl) clockEl.textContent = now.toLocaleTimeString('en-US', Object.assign({ hour: 'numeric', minute: '2-digit' }, zone));
  }
  tick();
  setInterval(tick, 20000);

  // 2. Projects without a page yet
  document.querySelectorAll('a[aria-disabled="true"]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  // 3. Reduced motion
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('video[autoplay]').forEach(function (v) {
      v.removeAttribute('autoplay');
      v.pause();
    });
  }

  // 4. Align the discipline with the header links
  var nav = document.querySelector('.bar .nav');
  var heads = document.querySelectorAll('.intro2');
  if (nav && heads.length) {
    var align = function () {
      heads.forEach(function (h) {
        h.style.setProperty('--navx', Math.max(0, nav.getBoundingClientRect().left - h.getBoundingClientRect().left) + 'px');
      });
    };
    align();
    window.addEventListener('resize', align);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(align);
  }

  // 5. Phones: the arrow under the home grid scrolls to more projects, and hides at the end
  var work = document.querySelector('.work');
  var swipe = document.querySelector('.swipe');
  if (work && swipe) {
    var check = function () {
      swipe.classList.toggle('end', work.scrollLeft + work.clientWidth >= work.scrollWidth - 4);
    };
    swipe.addEventListener('click', function () {
      work.scrollBy({ left: work.clientWidth * 0.8, behavior: 'smooth' });
    });
    work.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    check();
  }
})();
