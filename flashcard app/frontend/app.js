const flashcards = [
  {
    question: "What is HTML?",
    answer: "HyperText Markup Language"
  },
  {
    question: "What is CSS?",
    answer: "Cascading Style Sheets"
  },
  {
    question: "What is JavaScript?",
    answer: "Programming language for web development."
  },
  {
    question: "What is React?",
    answer: "JavaScript library for UI."
  },
  {
    question: "What is Node.js?",
    answer: "JavaScript runtime environment."
  }
];

let current = 0;

const card = document.getElementById("card");
const question = document.getElementById("question");
const answer = document.getElementById("answer");

function loadCard() {
  if (!flashcards[current]) return;
  question.textContent = flashcards[current].question;
  answer.textContent = flashcards[current].answer;
  card.classList.remove("flip");
}

function showAnswer() {
  card.classList.toggle("flip");
}

function nextCard() {
  current = (current + 1) % flashcards.length;
  loadCard();
}

function prevCard() {
  current = (current - 1 + flashcards.length) % flashcards.length;
  loadCard();
}

card.addEventListener("click", showAnswer);

loadCard();