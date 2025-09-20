const cards = document.querySelector('.cards');
const allDots = document.querySelectorAll('.dot'); 
const dots = document.querySelectorAll('.dot:not(.empty)'); // only clickable ones
const card = document.querySelector('.card');
const prevBtn = document.querySelector('.arrow-left');
const nextBtn = document.querySelector('.arrow-right');

let index = 0;

function showSlide(i) {
  index = i;
  const cardWidth = card.offsetWidth + 20; // add margin/gap if needed
  cards.style.transform = `translateX(${-index * cardWidth}px)`;

  allDots.forEach(dot => dot.classList.remove('active'));
  if (allDots[i]) {
    allDots[i].classList.add('active');
  }
}

// Dot click events (only 1-3)
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    showSlide(i);
    resetAutoSlide();
  });
});

// Arrow button events
prevBtn.addEventListener('click', () => {
  index = (index - 1 + dots.length) % dots.length;
  showSlide(index);
  resetAutoSlide();
});

nextBtn.addEventListener('click', () => {
  index = (index + 1) % dots.length;
  showSlide(index);
  resetAutoSlide();
});

// Auto slide
function autoSlide() {
  index = (index + 1) % dots.length; // only cycles through active dots
  showSlide(index);
}

let slideInterval = setInterval(autoSlide, 4000);

function resetAutoSlide() {
  clearInterval(slideInterval);
  slideInterval = setInterval(autoSlide, 4000);
}

// Initialize
showSlide(0);
