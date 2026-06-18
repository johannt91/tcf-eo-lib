let questions = [];
let currentQuestion = null;
let currentTopic = null;
let isQuestionVisible = false;

const topicSelect = document.getElementById("topicSelect");
const statusEl = document.getElementById("status");
const questionEl = document.getElementById("question");

const playBtn = document.getElementById("playBtn");
const revealBtn = document.getElementById("revealBtn");

async function loadTopic() {
  currentTopic = topicSelect.value;

  const saved = localStorage.getItem(`questions-${currentTopic}`);

  if (saved) {
    questions = JSON.parse(saved);
  } else {
    const response = await fetch(`./${currentTopic}.json`);

    if (!response.ok) {
      statusEl.textContent = `Could not load ${currentTopic}.json`;
      return;
    }

    questions = await response.json();
    saveProgress();
  }

  currentQuestion = null;
  clearDisplay();

  statusEl.textContent = `Loaded ${questions.length} questions. ${getAvailableQuestions().length} available.`;
}

function saveProgress() {
  if (!currentTopic) return;

  localStorage.setItem(
    `questions-${currentTopic}`,
    JSON.stringify(questions)
  );
}

function getAvailableQuestions() {
  return questions.filter((q) => !q.isAnswered);
}

function getRandomQuestion() {
  if (!currentTopic) {
    statusEl.textContent = "Please select a topic first.";
    return;
  }

  const available = getAvailableQuestions();

  if (available.length === 0) {
    clearDisplay();
    statusEl.textContent = `🎉 All questions are completed for ${currentTopic}.`;
    return;
  }

  const randomIndex = Math.floor(Math.random() * available.length);
  currentQuestion = available[randomIndex];

  hideQuestionText();

  statusEl.textContent = `${available.length} questions remaining in ${currentTopic}.`;
}

function hideQuestionText() {
  isQuestionVisible = false;

  questionEl.textContent =
    "Question hidden. Click reveal to see it.";

  questionEl.classList.add("hidden-question");
  questionEl.classList.remove("question-visible");
}

function revealQuestion() {
  if (!currentQuestion) {
    statusEl.textContent = "Please get a random question first.";
    return;
  }

  isQuestionVisible = true;

  questionEl.textContent = currentQuestion.question;

  questionEl.classList.remove("hidden-question");
  questionEl.classList.add("question-visible");
}

function markCurrentQuestion(isAnswered) {
  if (!currentQuestion) {
    statusEl.textContent = "Please get a random question first.";
    return;
  }

  const question = questions.find(
    (q) => q.id === currentQuestion.id
  );

  if (question) {
    question.isAnswered = isAnswered;
    saveProgress();
  }

  getRandomQuestion();
}

function resetTopic() {
  if (!currentTopic) {
    statusEl.textContent = "Please select a topic first.";
    return;
  }

  questions = questions.map((q) => ({
    ...q,
    isAnswered: false,
  }));

  saveProgress();

  currentQuestion = null;

  clearDisplay();

  statusEl.textContent =
    `Reset complete. ${questions.length} questions available in ${currentTopic}.`;
}

function clearDisplay() {
  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
  }

  questionEl.textContent = "";

  questionEl.classList.remove("hidden-question");
  questionEl.classList.remove("question-visible");
}

// Topic selection
topicSelect.addEventListener("change", loadTopic);

// Initial load
window.addEventListener("DOMContentLoaded", () => {
  loadTopic();
});

// Random question
document
  .getElementById("randomBtn")
  .addEventListener("click", getRandomQuestion);

// Reveal text
revealBtn.addEventListener("click", revealQuestion);

// Play audio
playBtn.addEventListener("click", playQuestion);

// Mark completed
document.getElementById("correctBtn").addEventListener("click", () => {
  markCurrentQuestion(true);
});

// Reset topic
document.getElementById("resetBtn").addEventListener("click", resetTopic);