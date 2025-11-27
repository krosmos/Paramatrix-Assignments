// ------------------
// Editable questions array
// Replace these questions with your own set. Keep the same structure.
// ------------------
const QUESTIONS = [
  {
    q: "Who sits on the Iron Throne at the end of the series?",
    options: ["Jon Snow", "Daenerys Targaryen", "Bran Stark", "Sansa Stark"],
    a: 2,
    explain:
      "Bran Stark is chosen as King of the Six Kingdoms in the final episode.",
  },
  {
    q: "What is the name of Jon Snow’s direwolf?",
    options: ["Grey Wind", "Ghost", "Nymeria", "Summer"],
    a: 1,
    explain: "Ghost is Jon Snow’s loyal white direwolf.",
  },
  {
    q: "Which house’s motto is “Winter is Coming”?",
    options: [
      "House Lannister",
      "House Targaryen",
      "House Stark",
      "House Baratheon",
    ],
    a: 2,
    explain: "“Winter is Coming” is the motto of House Stark of Winterfell.",
  },
];

// State
let current = 0;
let score = 0;
const total = QUESTIONS.length;

// Elements
const qText = document.getElementById("questionText");
const optionsEl = document.getElementById("options");
const currentEl = document.getElementById("current");
const totalEl = document.getElementById("total");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progressBar");
const resultBox = document.getElementById("resultBox");
const resultScore = document.getElementById("resultScore");
const resultPercent = document.getElementById("resultPercent");

// Initialize
totalEl.textContent = total;
renderQuestion();

function renderQuestion() {
  // reset UI
  const item = QUESTIONS[current];
  qText.textContent = item.q;
  optionsEl.innerHTML = "";
  feedback.textContent = "";
  nextBtn.textContent = "Submit Answer";
  nextBtn.disabled = true;
  nextBtn.style.display = "inline-block";
  resultBox.classList.remove("show");

  // render options
  item.options.forEach((opt, i) => {
    const id = `opt_${i}`;
    const label = document.createElement("label");
    label.className = "option";
    label.setAttribute("data-index", i);

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = i;
    radio.id = id;
    radio.addEventListener("change", () => (nextBtn.disabled = false));

    const span = document.createElement("span");
    span.textContent = opt;

    label.appendChild(radio);
    label.appendChild(span);
    optionsEl.appendChild(label);
  });

  // update counters
  currentEl.textContent = current + 1;
  scoreEl.textContent = score;
  updateProgress();
}

function updateProgress() {
  const perc = Math.round((current / total) * 100);
  progressBar.style.width = perc + "%";
}

nextBtn.addEventListener("click", handleSubmit);
nextBtn.style.display = "inline-block";
restartBtn.addEventListener("click", resetQuiz);

function handleSubmit() {
  const selected = document.querySelector('input[name="answer"]:checked');
  if (!selected) return; // shouldn't happen due to disabled button
  const answerIndex = Number(selected.value);
  const item = QUESTIONS[current];

  // Disable inputs
  document
    .querySelectorAll('input[name="answer"]')
    .forEach((i) => (i.disabled = true));

  // Mark options
  const labels = Array.from(document.querySelectorAll(".option"));
  labels.forEach((lbl) => {
    const idx = Number(lbl.getAttribute("data-index"));
    lbl.classList.remove("correct", "incorrect");
    if (idx === item.a) lbl.classList.add("correct");
    if (idx === answerIndex && idx !== item.a) lbl.classList.add("incorrect");
  });

  // update score & feedback
  if (answerIndex === item.a) {
    score++;
    feedback.textContent = "Correct! " + (item.explain || "");
  } else {
    feedback.textContent =
      "Incorrect. " +
      (item.explain || "Correct answer: " + item.options[item.a]);
  }
  scoreEl.textContent = score;

  // move to next state
  nextBtn.textContent = current < total - 1 ? "Next Question" : "Finish Quiz";

  // change button behavior: now advances
  nextBtn.removeEventListener("click", handleSubmit);
  nextBtn.addEventListener("click", goNext);
}

function goNext() {
  nextBtn.removeEventListener("click", goNext);
  nextBtn.addEventListener("click", handleSubmit);

  if (current < total - 1) {
    current++;
    renderQuestion();
  } else {
    // Directly show results without increasing count
    showResults();
    nextBtn.disabled = true;
  }
}

function showResults() {
  resultBox.classList.add("show");
  nextBtn.style.display = "none"; // hide next button when finished
  resultScore.textContent = `You scored ${score} / ${total}`;
  const pct = Math.round((score / total) * 100);
  resultPercent.textContent = `${pct}% correct`;
  progressBar.style.width = "100%";
}

function resetQuiz() {
  current = 0;
  score = 0;
  // re-enable button listeners safely
  nextBtn.removeEventListener("click", goNext);
  nextBtn.addEventListener("click", handleSubmit);
  nextBtn.style.display = "inline-block";
  nextBtn.disabled = true;
  renderQuestion();
}

// Accessibility: allow pressing Enter on focused Next button
nextBtn.addEventListener("keydown", (e) => {
  if (e.key === "Enter") nextBtn.click();
});
