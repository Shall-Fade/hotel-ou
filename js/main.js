$(document).ready(function () {
  const $header = $(".header");

  function updateHeader() {
    const isScrolled = $(window).scrollTop() > 40;
    $header.toggleClass("header--scrolled", isScrolled);
  }

  $(window).on("scroll", updateHeader);
  updateHeader();
});

// Открытие мобильного меню
// Нажатие на кнопку
$(document).ready(function () {
  $(".mob-menu__btn").click(function () {
    $(".mob-menu__block").stop(true, true).slideToggle(300);
    $(".header").toggleClass("header--opened");
  });
});

// Нажатие по области вне блока
$(document).mouseup(function (e) {
  let container = $(".header");
  if (!container.is(e.target) && container.has(e.target).length === 0) {
    $(".mob-menu__block").stop(true, true).slideUp(300);
    $(".header").removeClass("header--opened");
  }
});

// Нажатие на esc
$(document).keyup(function (e) {
  if (e.keyCode === 27) {
    $(".mob-menu__block").stop(true, true).slideUp(300);
    $(".header").removeClass("header--opened");
  }
});

// Открытие FAQ вкладок
// Аккордеон
$(document).ready(function () {
  $(".faq__item .faq__text")
    .hide()
    .prev()
    .click(function () {
      $(this)
        .parents(".faq__item")
        .find(".faq__text")
        .not(this)
        .slideUp()
        .prev()
        .removeClass("faq__item--opened");
      $(this)
        .next()
        .not(":visible")
        .slideDown()
        .prev()
        .addClass("faq__item--opened");
    });
});
