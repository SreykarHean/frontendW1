// DATA INITIALIZATION -------------------------------------------------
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
];

// DOM ELEMENTS --------------------------------------------------------
const container = document.getElementById("questions-list");
const addBtn = document.getElementById("addBtn");
const saveBtn = document.getElementById("modal-save-btn");
const modal = document.getElementById("modal-container");
const header = document.getElementById("modal-header");

let currentEditIndex = null;

// EVENT LISTENERS -----------------------------------------------------
addBtn.addEventListener("click", () => openModal(false));
saveBtn.addEventListener("click", saveQuestion);

// FUNCTIONS -----------------------------------------------------------

// Save questions to localStorage
function saveData() {
  localStorage.setItem("quizData", JSON.stringify(questions));
}

// Render all questions
function renderQuestions() {
  container.innerHTML = "";
  questions.forEach((q, index) => {
    let div = document.createElement("div");
    div.className = "question-item";
    div.innerHTML = `
      <b>${index + 1}. ${q.title}</b>
      <div>
        <button onclick="editQuestion(${index})">Edit</button>
        <button onclick="deleteQuestion(${index})">Delete</button>
      </div>
    `;
    container.appendChild(div);
  });
}

// Modal control
function openModal(isEdit = false, index = null) {
  modal.style.display = "flex";
  currentEditIndex = index;

  if (isEdit) {
    header.innerText = "Edit question";
    saveBtn.innerText = "Save";
    const q = questions[index];
    document.getElementById("modal-title").value = q.title;
    document.getElementById("modal-A").value = q.choiceA;
    document.getElementById("modal-B").value = q.choiceB;
    document.getElementById("modal-C").value = q.choiceC;
    document.getElementById("modal-D").value = q.choiceD;
    document.getElementById("modal-correct").value = q.correct;
  } else {
    header.innerText = "Create new question";
    saveBtn.innerText = "Create";
    resetModalFields();
  }
}

function closeModal() {
  modal.style.display = "none";
}

function resetModalFields() {
  document.getElementById("modal-title").value = "";
  document.getElementById("modal-A").value = "";
  document.getElementById("modal-B").value = "";
  document.getElementById("modal-C").value = "";
  document.getElementById("modal-D").value = "";
  document.getElementById("modal-correct").value = "A";
}

// Save or update question
function saveQuestion() {
  const title = document.getElementById("modal-title").value;
  const A = document.getElementById("modal-A").value;
  const B = document.getElementById("modal-B").value;
  const C = document.getElementById("modal-C").value;
  const D = document.getElementById("modal-D").value;
  const correct = document.getElementById("modal-correct").value;

  if (title && A && B && C && D && correct) {
    const newQuestion = { title, choiceA: A, choiceB: B, choiceC: C, choiceD: D, correct };

    if (currentEditIndex !== null) {
      questions[currentEditIndex] = newQuestion;
    } else {
      questions.push(newQuestion);
    }

    saveData();
    renderQuestions();
    closeModal();
  } else {
    alert("Please fill in all fields");
  }
}

// Edit existing question
function editQuestion(i) {
  openModal(true, i);
}

// Delete question
function deleteQuestion(index) {
  if (confirm("Are you sure you want to delete this question?")) {
    questions.splice(index, 1);
    saveData();
    renderQuestions();
  }
}

// INITIAL RENDER ------------------------------------------------------
renderQuestions();
