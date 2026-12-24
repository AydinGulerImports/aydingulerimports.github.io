/* 
Author: Ilay Guler
Description: JavaScript for Photo Carousel element on index.html. 
            Handles clicks, autoscrolling, and swiping on phones to move images.
*/
const track = document.querySelector('.carousel-track');
const slides = track.children;
const dotsContainer = document.querySelector('.carousel-dots');
let index = 0;

// Build one dot per slide
for (let i = 0; i < slides.length; i++) {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', `Go to photo ${i + 1}`);
  dot.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(dot);
}
const dots = dotsContainer.children;

function goTo(i) {
  /* Handles changing photos & wrap-around based on the children (which are image elements) under carousel-track */
  index = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${index * 100}%)`;
  for (let d = 0; d < dots.length; d++) {
    dots[d].classList.toggle('active', d === index);
  }
}

document.querySelector('.next').addEventListener('click', () => goTo(index + 1));
document.querySelector('.prev').addEventListener('click', () => goTo(index - 1));

goTo(0); // initialize

let timer = setInterval(() => goTo(index + 1), 5000);
const carousel = document.querySelector('.photo-carousel');
carousel.addEventListener('mouseenter', () => clearInterval(timer));
carousel.addEventListener('mouseleave', () => {
  timer = setInterval(() => goTo(index + 1), 5000);
});

let startX = 0;
track.addEventListener('touchstart', e => startX = e.touches[0].clientX);
track.addEventListener('touchend', e => {
  const diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 50) goTo(index + (diff < 0 ? 1 : -1));
});