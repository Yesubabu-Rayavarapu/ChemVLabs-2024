(function () {
  'use strict';

  var menuButton = document.querySelector('.menu-button');
  var navigation = document.querySelector('.site-nav');
  var navigationLinks = document.querySelectorAll('.site-nav a');

  function closeMenu() {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }

  if (menuButton && navigation) {
    menuButton.addEventListener('click', function () {
      var isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      navigation.classList.toggle('is-open', !isOpen);
    });
  }

  navigationLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });
}());
