"use strict";

// Selecting Elements...
const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const btnCloseModal = document.querySelector(".btn--close-modal");
const btnsOpenModal = document.querySelectorAll(".btn--show-modal");
const tabs = document.querySelectorAll(".operations__tab");
const nav = document.querySelector(".nav");
const navlinks = document.querySelector(".nav__links");
const navlink = document.querySelectorAll(".nav__link");
const btnScrollTo = document.querySelector(".btn--scroll-to");
const tabContainer = document.querySelector(".operations__tab-container");
const opreationContent = document.querySelectorAll(".operations__content");
const section1 = document.querySelector("#section--1");
const header = document.querySelector(".header");
const targetImgs = document.querySelectorAll("img[data-src]");
// Slider Components
const slider = document.querySelector(".slider");
const rightBtn = document.querySelector(".slider__btn--right");
const leftBtn = document.querySelector(".slider__btn--left");
const slides = document.querySelectorAll(".slide");
const dotsBox = document.querySelector(".dots");

///////////////////////////////////////
// Modal window

const openModal = function () {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
};

const closeModal = function () {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
};

btnsOpenModal.forEach((btn) => btn.addEventListener("click", openModal));
btnCloseModal.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});
// ////////////////////////////////////

// ////////////////////////////////////

const navActions = function () {
  // Smooth Scrolling...
  navlinks.addEventListener("click", function (e) {
    e.preventDefault();

    if (e.target === this || e.target.classList.contains("btn--show-modal"))
      return;
    const sectionToMove = document.querySelector(
      `${e.target.getAttribute("href")}`
    );
    sectionToMove.scrollIntoView({ behavior: "smooth" });
  });

  btnScrollTo.addEventListener("click", (e) => {
    const s1coods = section1.getBoundingClientRect();

    // window.scrollTo({
    //   top: s1coods.y + window.pageYOffset,
    //   behavior: "smooth",
    // });
    section1.scrollIntoView({ behavior: "smooth" });
  });
  nav.addEventListener("mouseover", function (e) {
    if (e.target.classList.contains("nav__link")) {
      navlink.forEach((link) => (link.style.opacity = 0.4));
      e.target.style.opacity = 1;
      this.querySelector("#logo").style.opacity = 0.4;
    }
  });
  nav.addEventListener("mouseout", function (e) {
    if (e.target.classList.contains("nav__link")) {
      navlink.forEach((link) => (link.style.opacity = 1));
      this.querySelector("#logo").style.opacity = 1;
    }
  });

  // Sticky Nav...
  const stickyNav = function (entries) {
    const [entry] = entries;
    if (!entry.isIntersecting) nav.classList.add("sticky");
    else nav.classList.remove("sticky");
  };
  const options = {
    root: null,
    threshold: 0.1,
  };
  const headerObserver = new IntersectionObserver(stickyNav, options);
  headerObserver.observe(header);
};
navActions();
// Tab Component...
const tabComponent = function () {
  tabContainer.addEventListener("click", function (e) {
    if (e.target === this) return;
    const activeTab = e.target.closest(".operations__tab");
    const activeContent = this.parentNode.querySelector(
      `.operations__content--${activeTab.getAttribute("data-tab")}`
    );
    // Removing the active class
    tabs.forEach((t) => t.classList.remove("operations__tab--active"));
    opreationContent.forEach((content) =>
      content.classList.remove("operations__content--active")
    );
    // Adding the active class
    activeTab
      .closest(".operations__tab")
      .classList.add("operations__tab--active");

    activeContent.classList.add("operations__content--active");
  });
};
tabComponent();

// Lazy Load Images...
const imageLoad = function () {
  const loadImg = function (entries, observer) {
    const [entry] = entries;
    if (!entry.isIntersecting) return;
    entry.target.src = entry.target.dataset.src;
    entry.target.addEventListener("load", (e) =>
      e.target.classList.remove("lazy-img")
    );

    observer.unobserve(entry.target);
  };
  const imgObserver = new IntersectionObserver(loadImg, {
    root: null,
    threshold: 0.1,
  });
  targetImgs.forEach((img) => imgObserver.observe(img));
};
imageLoad();
// Lazy Load Images...
const sectionReveal = function () {
  const allSections = document.querySelectorAll(".section");
  allSections.forEach((s) => s.classList.add("section--hidden"));
  const sectionRevealing = function (entries, observer) {
    const [entry] = entries;
    if (!entry.isIntersecting) return;
    entry.target.classList.remove("section--hidden");
  };
  const sectionObserver = new IntersectionObserver(sectionRevealing, {
    root: null,
    threshold: 0.1,
    rootMargin: "200px",
  });
  allSections.forEach((s) => sectionObserver.observe(s));
};
// sectionReveal();

// Slider Component...
const sliderWorking = function () {
  let curSlide = 0;
  const slideToMove = function (curSlide, dot = false) {
    slides.forEach((slider, i) => {
      slider.style.transform = `translate(${100 * (i - curSlide)}%)`;
      if (dot === true)
        dotsBox.innerHTML += `<div class="dots__dot dot-${i}" data-num ='${i}'></div>`;
    });
  };
  slideToMove(0, true);
  // Creating Dots...
  const activeDot = function (curSlide) {
    const dots = dotsBox.querySelectorAll(".dots__dot");
    dots.forEach((dot) => dot.classList.remove("dots__dot--active"));
    dots[curSlide].classList.add("dots__dot--active");
  };
  activeDot(0);
  // Dot Click...
  const dotClick = function (curSlide) {
    dotsBox.addEventListener("click", function (e) {
      if (e.target === this) return;
      curSlide = e.target.dataset.num;
      slideToMove(curSlide);
      activeDot(curSlide);
    });
  };
  dotClick();

  const runFunc = function (curSlide) {
    dotClick(curSlide);
    slideToMove(curSlide);
    activeDot(curSlide);
  };

  rightBtn.addEventListener("click", function () {
    if (curSlide === slides.length - 1) curSlide -= slides.length;
    curSlide++;
    runFunc(curSlide);
  });
  leftBtn.addEventListener("click", function () {
    if (curSlide === 0) curSlide = slides.length;
    curSlide--;
    runFunc(curSlide);
  });
};
sliderWorking();
