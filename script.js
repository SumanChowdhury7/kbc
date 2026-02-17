const startScreen = document.querySelector(".start-screen");
const quizScreen = document.querySelector(".quiz-screen");
const resultScreen = document.querySelector(".result-screen");
const startBtn = document.querySelector("#startBtn");
const restartBtn = document.querySelector("#restartBtn");
const questionEl = document.querySelector("#question");
const options = document.querySelectorAll(".option");
const timerEl = document.querySelector("#timer");
const timerBox = document.querySelector(".timer-box");
const progressEl = document.querySelector("#progress");
const progressBar = document.querySelector(".progress-bar");
const scoreViewEl = document.querySelector("#score-view");
const scoreEl = document.querySelector("#score");

let current = 0;
let score = 0;
let timer;
let timeLeft = 15;
let positive = 5;
let negative = 2;
let totalTime = 15;
let warningCount = 0;

startBtn.onclick = startQuiz;
restartBtn.onclick = () => location.reload();
function enterFullscreen() {
  if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen();
  }
}
 function handleViolation() {
  warningCount++;

  if (warningCount === 1) {
    alert("Warning! Do not switch tabs. Next time your exam will be submitted.");
  } else if (warningCount >= 2) {
    alert("Exam auto-submitted due to multiple violations.");
    submitExam();
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    handleViolation();
  }
});

function submitExam() {
  clearInterval(timer);

  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  scoreEl.textContent = `${score} / ${questions.length}`;

  if (document.fullscreenElement) {
    document.exitFullscreen();
  }
}


 

function startQuiz() {
  enterFullscreen();

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  loadQuestion();
}

function loadQuestion() {
  resetTimer();
  let q = questions[current];
  questionEl.textContent = q.question;
  progressEl.textContent = `${current + 1} / ${questions.length}`;

  const progressPercent = (current / questions.length) * 100;
  progressBar.style.width = `${progressPercent}%`;

  options.forEach((btn, i) => {
    btn.textContent = q.options[i];
    btn.className = "option";
    btn.onclick = () => checkAnswer(i);
  });
}

function checkAnswer(index) {
  clearInterval(timer);
  if (index === questions[current].answer) {
    score = score + positive;
    options[index].classList.add("correct");
  } else {
    score = score - negative;
    options[index].classList.add("wrong");
    options[questions[current].answer].classList.add("correct");
  }
  scoreViewEl.textContent = `${score}`;

  setTimeout(nextQuestion, 1000);
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  scoreEl.textContent = `${score} / ${questions.length * 5}`;
}
function updateTimer() {
  const percent = (timeLeft / totalTime) * 100;
  timerBox.classList.remove("safe", "warning", "danger");

  if (percent > 60) {
    timerBox.classList.add("safe");
  } else if (percent > 30) {
    timerBox.classList.add("warning");
  } else {
    timerBox.classList.add("danger");
  }
}

function resetTimer() {
  clearInterval(timer);
  timeLeft = totalTime;
  timerEl.textContent = timeLeft;

  updateTimer();

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;

    updateTimer();

    if (timeLeft === 0) {
      clearInterval(timer);
      options.forEach((btn) => (btn.disabled = true));
      setTimeout(nextQuestion, 600);
    }
  }, 1000);
}
