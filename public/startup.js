(function () {
  var ids = document.currentScript.dataset.themes.split(' ');
  var t = 'christmas';
  document.documentElement.classList.add('js');
  try {
    var stored = localStorage.getItem('av-theme');
    if (stored && ids.indexOf(stored) !== -1) t = stored;
  } catch (e) {}
  document.documentElement.dataset.theme = t;
  try { if (sessionStorage.getItem('av-booted')) document.documentElement.classList.add('booted'); } catch (e) {}
})();
