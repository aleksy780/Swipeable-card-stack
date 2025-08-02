const wrapper = document.querySelector(".swipeable-cards-wrapper");
const cardsContainer = document.getElementById("swipeableCards");
const cards = Array.from(cardsContainer.children);
const indicatorsContainer = document.getElementById("swipeIndicators");
let cardCount = cards.length;
let cardWidth = wrapper.offsetWidth;
let currentIndex = 0;
let startX = 0;
let currentX = 0;
let isDragging = false;
let lastTranslate = 0;

function renderIndicators(idx) {
  indicatorsContainer.innerHTML = "";
  for (let i = 0; i < cardCount; i++) {
    const dot = document.createElement("div");
    dot.className = "swipe-indicator" + (i === idx ? " active" : "");
    indicatorsContainer.appendChild(dot);
  }
}

function snapToCard(idx, animate = true) {
  currentIndex = Math.max(0, Math.min(cardCount - 1, idx));
  let translateX = -currentIndex * cardWidth;
  cardsContainer.style.transition = animate
    ? "transform 0.48s cubic-bezier(.7,.27,.26,.97)"
    : "none";
  cardsContainer.style.transform = `translateX(${translateX}px)`;
  lastTranslate = translateX;
  renderIndicators(currentIndex);
}

function handleResize() {
  cardWidth = wrapper.offsetWidth;
  snapToCard(currentIndex, false);
}
window.addEventListener("resize", handleResize);

function getEventX(e) {
  if (e.touches && e.touches[0]) return e.touches[0].clientX;
  return e.clientX;
}

function onDragStart(e) {
  isDragging = true;
  startX = getEventX(e);
  cardsContainer.style.transition = "none";
}
function onDragMove(e) {
  if (!isDragging) return;
  currentX = getEventX(e);
  let deltaX = currentX - startX;
  cardsContainer.style.transform = `translateX(${lastTranslate + deltaX}px)`;
}
function onDragEnd(e) {
  if (!isDragging) return;
  isDragging = false;
  let deltaX = getEventX(e) - startX;
  let threshold = cardWidth / 4;
  if (deltaX < -threshold && currentIndex < cardCount - 1) {
    snapToCard(currentIndex + 1);
  } else if (deltaX > threshold && currentIndex > 0) {
    snapToCard(currentIndex - 1);
  } else {
    snapToCard(currentIndex);
  }
}

cardsContainer.addEventListener("touchstart", onDragStart, { passive: true });
cardsContainer.addEventListener("touchmove", onDragMove, { passive: true });
cardsContainer.addEventListener("touchend", onDragEnd);

cardsContainer.addEventListener("mousedown", onDragStart);
window.addEventListener("mousemove", onDragMove);
window.addEventListener("mouseup", onDragEnd);

cardsContainer.addEventListener("dragstart", (e) => e.preventDefault());

indicatorsContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("swipe-indicator")) {
    let idx = Array.from(indicatorsContainer.children).indexOf(e.target);
    snapToCard(idx);
  }
});

snapToCard(0, false);
