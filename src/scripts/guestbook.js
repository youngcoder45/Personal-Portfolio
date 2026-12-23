(function () {
  var KEY = 'aditya_guestbook_v1';
  var form = document.getElementById('gbForm');
  var nameInput = document.getElementById('gbName');
  var msgInput = document.getElementById('gbMsg');
  var log = document.getElementById('gbLog');
  var countEl = document.getElementById('gbCount');
  if (!form || !nameInput || !msgInput || !log) return;

  function loadSaved() {
    try {
      var raw = localStorage.getItem(KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function renderSaved() {
    var existing = log.querySelectorAll('[data-local="1"]');
    for (var i = 0; i < existing.length; i++) existing[i].remove();

    var items = loadSaved();
    for (var j = items.length - 1; j >= 0; j--) {
      var item = items[j];
      var row = document.createElement('div');
      row.className = 'gb-entry';
      row.setAttribute('data-local', '1');

      var meta = document.createElement('div');
      meta.className = 'gb-meta';

      var strong = document.createElement('strong');
      strong.className = 'gb-author';
      strong.textContent = item.name;

      var date = document.createElement('span');
      date.className = 'gb-date';
      date.textContent = item.date + ' · local';

      meta.appendChild(strong);
      meta.appendChild(date);

      var p = document.createElement('p');
      p.className = 'gb-text';
      p.textContent = item.msg;

      row.appendChild(meta);
      row.appendChild(p);
      log.insertBefore(row, log.firstChild);
    }
    if (countEl) {
      countEl.textContent = String(2 + items.length) + ' entries';
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = String(nameInput.value || '').trim().slice(0, 32);
    var msg = String(msgInput.value || '').trim().slice(0, 200);
    if (!name || !msg) return;

    var items = loadSaved();
    var now = new Date();
    var stamp = now.toISOString().slice(0, 10);
    items.push({ name: name, msg: msg, date: stamp });
    try {
      localStorage.setItem(KEY, JSON.stringify(items.slice(-20)));
    } catch (err) {
      // ignore storage quota errors
    }
    msgInput.value = '';
    renderSaved();
  });

  renderSaved();
})();
