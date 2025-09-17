let index = 0;
function moveLeft() {
  const grid = document.querySelector(".card-grid");
  const cards = document.querySelectorAll(".card").length;
  const visible = 3;
  if (index > 0) {
    index--;
  } else {
    index = Math.ceil(cards / visible) - 1; // لو وصل لأول كارت يرجع للآخر
  }
  grid.style.transform = `translateX(-${index * 100}%)`;
}

function moveRight() {
  const grid = document.querySelector(".card-grid");
  const cards = document.querySelectorAll(".card").length;
  const visible = 3;
  if (index < Math.ceil(cards / visible) - 1) {
    index++;
  } else {
    index = 0; // يرجع للأول
  }
  grid.style.transform = `translateX(-${index * 100}%)`;
}

const toggle = document.getElementById("menuToggle");
const menu = document.querySelector(".menu");

toggle.addEventListener("click", () => {
  toggle.classList.toggle("active");
  menu.classList.toggle("active");
});










    



