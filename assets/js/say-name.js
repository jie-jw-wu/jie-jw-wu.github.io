// Plays the name recording when a .say-name button is clicked.
// One shared Audio object, so the two buttons never overlap.
(function () {
  var audio = null, current = null;
  function stop() {
    if (current) current.classList.remove('playing');
    current = null;
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.say-name');
    if (!btn) return;
    if (!audio) {
      audio = new Audio(btn.getAttribute('data-audio'));
      audio.addEventListener('ended', stop);
      audio.addEventListener('error', stop);
    }
    stop();
    audio.currentTime = 0;
    current = btn;
    btn.classList.add('playing');
    var p = audio.play();
    if (p && p.catch) p.catch(stop);
  });
})();
