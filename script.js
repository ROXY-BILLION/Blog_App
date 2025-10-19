// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// Read More / Read Less Function
const readMoreBtns = document.querySelectorAll('.read-more');

readMoreBtns.forEach(button => {
  button.addEventListener('click', () => {
    const moreText = button.previousElementSibling.querySelector('.more-text');

    if (moreText.style.display === 'inline') {
      moreText.style.display = 'none';
      button.textContent = 'Read More';
    } else {
      moreText.style.display = 'inline';
      button.textContent = 'Read Less';
    }
  });
});
