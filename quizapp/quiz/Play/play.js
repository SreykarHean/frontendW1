// DOM ELEMENTS ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#scoreContainer");
const dom_start = document.querySelector("#start");
const dom_startBtn = document.querySelector("#start-btn");

// Event listener for Start Quiz button
dom_startBtn.addEventListener("click", onStart);

// DATA ---------------------------------------------------------
// Load questions from localStorage so edits sync with Edit view
let questions = JSON.parse(localStorage.getItem("quizData")) || [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];

let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

function hide(el) {
  el.style.display = "none";
}
function show(el) {
  el.style.display = "block";
}

function clearStyles() {
  document.querySelectorAll(".choice").forEach(c => {
    c.style.backgroundColor = "#f7f8fa";
    c.style.pointerEvents = "auto";
  });
}

function disableChoices() {
  document.querySelectorAll(".choice").forEach(c => {
    c.style.pointerEvents = "none";
  });
}

function onStart() {
  runningQuestionIndex = 0;
  score = 0;
  hide(dom_start);
  show(dom_quiz);
  hide(dom_score);
  renderQuestion();
}

function renderQuestion() {
  clearStyles();
  let q = questions[runningQuestionIndex];

  // Progress Bar
  let progressPercent = (runningQuestionIndex / questions.length) * 100;
  let progressBar = document.getElementById("progress-bar");
  if (progressBar) {
    progressBar.style.width = progressPercent + "%";
  }

  // Show the question text
  dom_question.innerText = `Question ${runningQuestionIndex + 1}: ${q.title}`;
  
  dom_choiceA.innerText = q.choiceA;
  dom_choiceB.innerText = q.choiceB;
  dom_choiceC.innerText = q.choiceC;
  dom_choiceD.innerText = q.choiceD;
}

function onPlayerSubmit(answer) {
  disableChoices();
  let q = questions[runningQuestionIndex];

  if (answer === q.correct) {
    score++;
    document.getElementById(answer).style.backgroundColor = "lightgreen";
  } else {
    document.getElementById(answer).style.backgroundColor = "#ffb3b3";
    document.getElementById(q.correct).style.backgroundColor = "lightgreen";
  }

  setTimeout(() => {
    runningQuestionIndex++;
    if (runningQuestionIndex < questions.length) {
      renderQuestion();
    } else {
      // Set bar to 100% on the last question
      let progressBar = document.getElementById("progress-bar");
      if (progressBar) progressBar.style.width = "100%";
      renderScore();
    }
  }, 800);
}

function renderScore() {
  hide(dom_quiz);
  show(dom_score);

  let percent = Math.round((score / questions.length) * 100);
  let emoji = percent > 80 ? "🏆" :
              percent > 60 ? "😀" :
              percent > 40 ? "🙂" :
              percent > 20 ? "😐" : "😢";

  dom_score.innerHTML = `
    <h2>Your Score: ${score}/${questions.length}</h2>
    <p>${percent}% ${emoji}</p>
    <button onclick="restartQuiz()">Restart</button>
  `;
}

function restartQuiz() {
  hide(dom_score);
  show(dom_start);
}

// INIT ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);
