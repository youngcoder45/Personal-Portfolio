(function () {
  var ids = ['paper','dark','nord','dracula','sunset','dim','synthwave','forest','abyss','retro','cyberpunk','halloween','autumn','coffee'];
  var t = 'paper';
  document.documentElement.classList.add('js');
  try {
    var stored = localStorage.getItem('av-theme');
    if (stored && ids.indexOf(stored) !== -1) t = stored;
  } catch (e) {}
  document.documentElement.dataset.theme = t;
  try { if (sessionStorage.getItem('av-booted')) document.documentElement.classList.add('booted'); } catch (e) {}
})();
