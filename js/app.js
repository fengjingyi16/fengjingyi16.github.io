/* Steam 商店首页 · 交互脚本（从 index.html 拆分） */
/* =========================================================
   交互：窄屏侧栏开合 + 中栏滚动高亮当前章节
   ========================================================= */
(function () {
  var rail = document.getElementById('railLeft');
  var scrim = document.getElementById('scrim');
  var menuBtn = document.getElementById('menuBtn');

  function closeRail() {
    rail.classList.remove('open');
    scrim.classList.remove('show');
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      rail.classList.add('open');
      scrim.classList.add('show');
    });
  }
  if (scrim) scrim.addEventListener('click', closeRail);
  if (rail) {
    rail.addEventListener('click', function (e) {
      if (e.target.closest('a[href^="#"]')) closeRail();
    });
  }

  /* 中栏滚动时，左侧对应章节高亮 */
  var feed = document.getElementById('feed');
  var spies = [].slice.call(document.querySelectorAll('.nav-item[data-spy]'));
  if (feed && spies.length && 'IntersectionObserver' in window) {
    var byTarget = {};
    spies.forEach(function (a) {
      var el = document.querySelector(a.getAttribute('href'));
      if (el) byTarget[el.id] = a;
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        spies.forEach(function (a) { a.classList.remove('on'); });
        var link = byTarget[entry.target.id];
        if (link) link.classList.add('on');
      });
    }, { root: feed, rootMargin: '-12% 0px -68% 0px', threshold: 0 });
    Object.keys(byTarget).forEach(function (id) {
      io.observe(document.getElementById(id));
    });
  }
})();
