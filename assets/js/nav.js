// Mobile menu toggle. Without JavaScript the menu is simply shown as a list.
(function () {
  var btn = document.querySelector('.nav-btn');
  var menu = document.getElementById('menu');
  if (!btn || !menu) return;
  var mq = window.matchMedia('(max-width: 63.99em)');
  function apply() {
    if (mq.matches) {
      btn.hidden = false;
      menu.classList.add('is-collapsible');
      set(false);
    } else {
      btn.hidden = true;
      menu.classList.remove('is-collapsible', 'is-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  }
  function set(open) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.classList.toggle('is-open', open);
  }
  btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
  });
  (mq.addEventListener ? mq.addEventListener('change', apply) : mq.addListener(apply));
  apply();
})();
