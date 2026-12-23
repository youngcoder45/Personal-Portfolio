(function () {
  var rows = document.querySelectorAll('[data-probe]');
  var overall = document.getElementById('statusOverall');
  var reprobeBtn = document.getElementById('reprobeBtn');

  function runProbes() {
    if (overall) overall.textContent = 'probing…';
    var pending = rows.length;
    var okCount = 0;

    rows.forEach(function (row) {
      var url = row.getAttribute('data-probe');
      var stateEl = row.querySelector('.st-state');
      var rttEl = row.querySelector('.st-rtt');
      if (!url || !stateEl || !rttEl) return;

      stateEl.textContent = 'checking…';
      stateEl.className = 'st-state';
      var t0 = performance.now();

      fetch(url, { method: 'HEAD', cache: 'no-store' })
        .then(function (res) {
          var dt = Math.round(performance.now() - t0);
          rttEl.textContent = dt + ' ms';
          if (res.ok) {
            okCount++;
            stateEl.textContent = 'operational (' + res.status + ')';
            stateEl.className = 'st-state ok';
          } else {
            stateEl.textContent = 'http ' + res.status;
            stateEl.className = 'st-state warn';
          }
        })
        .catch(function () {
          rttEl.textContent = '-- ms';
          stateEl.textContent = 'unreachable';
          stateEl.className = 'st-state err';
        })
        .finally(function () {
          pending--;
          if (pending === 0 && overall) {
            overall.textContent = okCount + '/' + rows.length + ' operational';
          }
        });
    });
  }

  var themeEl = document.getElementById('stTheme');
  if (themeEl) {
    themeEl.textContent = document.documentElement.getAttribute('data-theme') || 'paper (Day)';
  }

  var storageEl = document.getElementById('stStorage');
  if (storageEl) {
    try {
      localStorage.setItem('__probe', '1');
      localStorage.removeItem('__probe');
      storageEl.textContent = 'localStorage available';
    } catch (e) {
      storageEl.textContent = 'localStorage restricted';
    }
  }

  var clockEl = document.getElementById('stClock');
  if (clockEl) {
    var updateClock = function () {
      try {
        clockEl.textContent = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }).format(new Date()) + ' IST';
      } catch (e) {
        clockEl.textContent = new Date().toTimeString().slice(0, 8);
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  reprobeBtn?.addEventListener('click', runProbes);
  runProbes();
})();
