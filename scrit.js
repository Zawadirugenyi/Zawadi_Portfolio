const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = "Please fill out all fields!";
    formMessage.style.color = "red";
    return;
  }

  formMessage.textContent = "Thank you for reaching out!";
  formMessage.style.color = "green";
  form.reset();
});


let scrollAmount = 0;
const scrollPerClick = 320; // width of each project + gap

rightBtn.addEventListener('click', () => {
    portfolioGrid.scrollBy({ left: scrollPerClick, behavior: 'smooth' });
});

leftBtn.addEventListener('click', () => {
    portfolioGrid.scrollBy({ left: -scrollPerClick, behavior: 'smooth' });
});

const leftBtn = document.querySelector('.carousel-btn.left');
const rightBtn = document.querySelector('.carousel-btn.right');
const portfolioGrid = document.getElementById('portfolioGrid');

let currentIndex = 0;
const projectCount = portfolioGrid.children.length;
const visibleCount = 3; // show 3 at a time

function updateCarousel() {
  const offset = -(currentIndex * (100 / visibleCount));
  portfolioGrid.style.transform = `translateX(${offset}%)`;
}

rightBtn.addEventListener('click', () => {
  if (currentIndex < projectCount - visibleCount) {
    currentIndex++;
  } else {
    currentIndex = 0; // loop back
  }
  updateCarousel();
});

leftBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = projectCount - visibleCount; // jump to end
  }
  updateCarousel();
});

