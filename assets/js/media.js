/* Looping clips: silent, play only while on screen, and never move for
   visitors who ask their device for reduced motion. The button lets anyone
   pause (WCAG 2.2.2: moving content longer than 5 seconds needs a pause). */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('.loop').forEach(function (wrap) {
    var video = wrap.querySelector('video');
    var btn = wrap.querySelector('.loop__toggle');
    if (!video || !btn) return;

    var userPaused = reduce.matches;   // reduced motion: start paused on the poster
    var onScreen = false;
    btn.hidden = false;

    function render() {
      var paused = userPaused;
      wrap.classList.toggle('is-paused', paused);
      btn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
      if (!paused && onScreen) {
        var p = video.play();
        if (p && p.catch) p.catch(function () { userPaused = true; render(); });
      } else {
        video.pause();
      }
    }

    btn.addEventListener('click', function () { userPaused = !userPaused; render(); });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting; render();
      }, { threshold: 0.25 }).observe(wrap);
    } else {
      onScreen = true;
    }
    render();
  });
})();
