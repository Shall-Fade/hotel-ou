$(document).ready(function () {
  const $header = $('.header');

  function updateHeader() {
    const isScrolled = $(window).scrollTop() > 40;
    $header.toggleClass('header--scrolled', isScrolled);
  }

  $(window).on('scroll', updateHeader);
  updateHeader();
});