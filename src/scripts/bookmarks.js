(function () {
  var filters = document.querySelectorAll('[data-bm-filter]');
  var grid = document.querySelector('[data-bm-grid]');
  if (!filters.length || !grid) return;
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var tag = btn.getAttribute('data-bm-filter');
      filters.forEach(function (b) {
        b.classList.toggle('is-on', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      grid.querySelectorAll('[data-bm-tags]').forEach(function (card) {
        var list = (card.getAttribute('data-bm-tags') || '').split(' ');
        card.parentElement.hidden = !(tag === 'all' || list.indexOf(tag) !== -1);
      });
    });
  });
})();
