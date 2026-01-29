let i = 0;

const deck = document.querySelector(".deck");

const slides = document.querySelectorAll(".deck > section");

function go() {
  deck.style.transform = `translateX(-${i * 100}vw)`;
}

function next() {
  i = Math.min(i + 1, slides.length - 1);
  go();
}

function prev() {
  i = Math.max(i - 1, 0);
  go();
}

window.next = next;
window.prev = prev;
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    next();
  }
  if (e.key === "ArrowLeft") {
    prev();
  }
});
go();