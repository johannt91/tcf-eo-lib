const showCompletedBtn = document.getElementById("showCompletedBtn");
const completedBank = document.getElementById("completedBank");
const completedList = document.getElementById("completedList");

const topics = [
  "culture",
  "economie",
  "education",
  "environnement",
  "famille",
  "sante",
  "technologie",
];

function showCompletedBank() {
  completedList.innerHTML = "";

  topics.forEach((topic) => {
    const saved = localStorage.getItem(`questions-${topic}`);

    if (!saved) return;

    const topicQuestions = JSON.parse(saved);
    const completed = topicQuestions.filter((q) => q.isAnswered);

    if (completed.length === 0) return;

    const section = document.createElement("section");
    section.innerHTML = `<h3>${topic}</h3>`;

    completed.forEach((q) => {
      const p = document.createElement("p");
      p.textContent = `✅ ${q.question}`;
      section.appendChild(p);
    });

    completedList.appendChild(section);
  });

  completedBank.style.display = "block";
}

showCompletedBtn.addEventListener("click", showCompletedBank);