let questions = [];
let currentQuestion = null;
let currentTopic = null;

const topicSelect = document.getElementById("topicSelect");
const statusEl = document.getElementById("status");
const questionEl = document.getElementById("question");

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
    statusEl.textContent = "Please load a topic first.";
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

  questionEl.textContent = currentQuestion.question;

  statusEl.textContent = `${available.length} questions remaining in ${currentTopic}.`;
}

function markCurrentQuestion(isAnswered) {
  if (!currentQuestion) {
    statusEl.textContent = "Please get a random question first.";
    return;
  }

  const question = questions.find((q) => q.id === currentQuestion.id);

  if (question) {
    question.isAnswered = isAnswered;
    saveProgress();
  }

  if (isAnswered) {
    statusEl.textContent = "Marked as completed.";
  } else {
    statusEl.textContent = "Question kept in the practice pool.";
  }

  getRandomQuestion();
}

function resetTopic() {
  if (!currentTopic) {
    statusEl.textContent = "Please load a topic first.";
    return;
  }

  questions = questions.map((q) => ({
    ...q,
    isAnswered: false,
  }));

  saveProgress();
  currentQuestion = null;
  clearDisplay();

  statusEl.textContent = `Reset complete. ${questions.length} questions available in ${currentTopic}.`;
}

function clearDisplay() {
  questionEl.textContent = "";
}

// load the topic when the select changes
topicSelect.addEventListener("change", loadTopic);

// auto-load the first topic
window.addEventListener("DOMContentLoaded", loadTopic);

document
  .getElementById("randomBtn")
  .addEventListener("click", getRandomQuestion);

document.getElementById("correctBtn").addEventListener("click", () => {
  markCurrentQuestion(true);
});

document.getElementById("incorrectBtn").addEventListener("click", () => {
  markCurrentQuestion(false);
});

document.getElementById("resetBtn").addEventListener("click", resetTopic);