(function () {
  function tick() {
    var el = document.getElementById('ubarClock');
    if (!el) return;
    try {
      el.textContent = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }).format(new Date());
    } catch (e) {
      el.textContent = new Date().toTimeString().slice(0, 8);
    }
  }
  tick();
  setInterval(tick, 1000);
})();
