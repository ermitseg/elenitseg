// Simple Flashcard App Logic

let allCards = [];
let filteredCards = [];
let currentIndex = 0;
let showingAnswer = false;

const cardLabelEl = document.getElementById("cardLabel");
const cardContentEl = document.getElementById("cardContent");
const chipTextEl = document.getElementById("chipText");
const indexInfoEl = document.getElementById("indexInfo");
const statusTextEl = document.getElementById("statusText");

const chapterFilterEl = document.getElementById("chapterFilter");
const flipBtn = document.getElementById("flipBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const shuffleBtn = document.getElementById("shuffleBtn");

// Load flashcards from JSON file
fetch("flashcards.json")
  .then((response) => response.json())
  .then((data) => {
    allCards = data;
    applyFilter();
    statusTextEl.textContent = "Cards loaded successfully.";
  })
  .catch((error) => {
    console.error("Error loading flashcards:", error);
    cardContentEl.textContent = "Error: Could not load flashcards.json";
    statusTextEl.textContent = "Check that flashcards.json is in the same folder.";
  });

function applyFilter() {
  const chapter = chapterFilterEl.value;

  if (chapter === "all") {
    filteredCards = [...allCards];
  } else {
    filteredCards = allCards.filter((card) => card.chapter === chapter);
  }

  currentIndex = 0;
  showingAnswer = false;

  if (filteredCards.length === 0) {
    cardLabelEl.textContent = "No cards";
    cardContentEl.textContent = "No flashcards found for this filter.";
    chipTextEl.textContent = "";
    indexInfoEl.textContent = "0 / 0";
    flipBtn.disabled = true;
    nextBtn.disabled = true;
    prevBtn.disabled = true;
  } else {
    flipBtn.disabled = false;
    nextBtn.disabled = false;
    prevBtn.disabled = false;
    renderCard();
  }
}

function renderCard() {
  const card = filteredCards[currentIndex];
  if (!card) return;

  cardLabelEl.textContent = showingAnswer ? "Answer" : "Question";
  cardContentEl.textContent = showingAnswer ? card.answer : card.question;

  chipTextEl.textContent = `Chapter ${card.chapter} • ${card.topic}`;
  indexInfoEl.textContent = `${currentIndex + 1} / ${filteredCards.length}`;

  flipBtn.textContent = showingAnswer ? "Show Question" : "Show Answer";
}

function flipCard() {
  if (filteredCards.length === 0) return;
  showingAnswer = !showingAnswer;
  renderCard();
}

function nextCard() {
  if (filteredCards.length === 0) return;
  currentIndex = (currentIndex + 1) % filteredCards.length;
  showingAnswer = false;
  renderCard();
}

function prevCard() {
  if (filteredCards.length === 0) return;
  currentIndex = (currentIndex - 1 + filteredCards.length) % filteredCards.length;
  showingAnswer = false;
  renderCard();
}

function shuffleCards() {
  if (filteredCards.length === 0) return;

  // Fisher–Yates shuffle
  for (let i = filteredCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [filteredCards[i], filteredCards[j]] = [filteredCards[j], filteredCards[i]];
  }

  currentIndex = 0;
  showingAnswer = false;
  renderCard();
  statusTextEl.textContent = "Cards shuffled.";
}

// Event listeners
flipBtn.addEventListener("click", flipCard);
nextBtn.addEventListener("click", nextCard);
prevBtn.addEventListener("click", prevCard);
shuffleBtn.addEventListener("click", shuffleCards);
chapterFilterEl.addEventListener("change", applyFilter);

// Optional: Keyboard shortcuts (left/right arrows + space)
document.addEventListener("keydown", (event) => {
  if (filteredCards.length === 0) return;

  if (event.code === "ArrowRight") {
    nextCard();
  } else if (event.code === "ArrowLeft") {
    prevCard();
  } else if (event.code === "Space") {
    event.preventDefault();
    flipCard();
  }
});
