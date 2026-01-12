const card = document.querySelector(".card");

function revealCard() {
  const trigger = window.innerHeight * 0.75;
  if (card.getBoundingClientRect().top < trigger) {
    card.classList.add("show");
  }
}

window.addEventListener("scroll", revealCard);
window.addEventListener("load", revealCard);
