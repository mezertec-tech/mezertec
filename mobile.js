/* 가로로 넘치는 표에 '좌우로 밀어서 보기' 안내를 붙임 (mobile.css와 함께 사용) */
(function () {
  function mark() {
    var els = document.querySelectorAll('[style*="overflow-x: auto"], [style*="overflow-x:auto"]');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.tagName === 'NAV') continue;
      if (e.scrollWidth > e.clientWidth + 4) e.setAttribute('data-mz-scroll', '1');
      else e.removeAttribute('data-mz-scroll');
    }
  }
  var t;
  function later() { clearTimeout(t); t = setTimeout(mark, 150); }
  window.addEventListener('load', later);
  window.addEventListener('resize', later);
  document.addEventListener('DOMContentLoaded', later);
  setTimeout(mark, 1200);
})();
