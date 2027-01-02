(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  if (header) {
    var stuck = function () {
      header.classList.toggle("is-stuck", window.scrollY > 4);
    };
    stuck();
    window.addEventListener("scroll", stuck, { passive: true });
  }

  var nav = document.querySelector(".site-header .nav");
  if (nav) {
    var fades = function () {
      var max = nav.scrollWidth - nav.clientWidth;
      nav.classList.toggle("can-scroll-left", nav.scrollLeft > 2);
      nav.classList.toggle("can-scroll-right", nav.scrollLeft < max - 2);
    };
    var current = nav.querySelector('[aria-current="page"]');
    if (current) {
      // Center the active tab without moving the page itself.
      var offset = current.getBoundingClientRect().left - nav.getBoundingClientRect().left;
      nav.scrollLeft += offset - (nav.clientWidth - current.offsetWidth) / 2;
    }
    fades();
    nav.addEventListener("scroll", fades, { passive: true });
    window.addEventListener("resize", fades);
    if (document.fonts) document.fonts.ready.then(fades);
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var videos = document.querySelectorAll("video.demo-clip");
  var setMotion = function () {
    for (var i = 0; i < videos.length; i++) {
      var v = videos[i];
      if (reduce.matches) {
        v.pause();
        v.removeAttribute("autoplay");
      } else {
        v.setAttribute("autoplay", "");
        var play = v.play();
        if (play && play.catch) play.catch(function () {});
      }
    }
  };
  setMotion();
  if (reduce.addEventListener) reduce.addEventListener("change", setMotion);

  var flip = document.getElementById("flip");
  if (!flip) return;

  var words = flip.querySelectorAll("[data-word]");
  if (!words.length) return;

  if (reduce.matches) {
    for (var i = 0; i < words.length; i++) words[i].classList.remove("is-on");
    words[0].classList.add("is-on");
    return;
  }

  var index = 0;
  window.setInterval(function () {
    words[index].classList.remove("is-on");
    index = (index + 1) % words.length;
    words[index].classList.add("is-on");
  }, 2400);
})();
