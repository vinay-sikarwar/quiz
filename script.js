let questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris",
  },
  {
    question: "2 + 2 = ?",
    options: ["3", "4", "5", "6"],
    answer: "4",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    answer: "Mars",
  },
];

let quizQuestions = [];
let current = 0;
let score = 0;

function startQuiz() {
  quizQuestions = [...questions];
  current = 0;
  score = 0;
  document.getElementById("setup").style.display = "none";
  document.getElementById("customForm").style.display = "none";
  document.getElementById("result").style.display = "none";
  document.getElementById("quiz").style.display = "block";
  showQuestion();
}

function showCustomForm() {
  document.getElementById("setup").style.display = "none";
  document.getElementById("customForm").style.display = "block";
}

function startCustomQuiz() {
  try {
    let data = JSON.parse(document.getElementById("customQuestions").value);
    if (Array.isArray(data) && data.length > 0) {
      quizQuestions = data;
      current = 0;
      score = 0;
      document.getElementById("customForm").style.display = "none";
      document.getElementById("quiz").style.display = "block";
      showQuestion();
    } else {
      alert("Invalid questions format.");
    }
  } catch (e) {
    alert("Invalid JSON.");
  }
}

function showQuestion() {
  let q = quizQuestions[current];
  document.getElementById("question").innerText = q.question;
  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  q.options.forEach((opt) => {
    let btn = document.createElement("button");
    btn.innerText = opt;
    btn.className = "btn option";
    btn.onclick = () => checkAnswer(btn, q.answer);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(btn, correct) {
  let options = document.querySelectorAll(".option");
  options.forEach((b) => {
    b.disabled = true;
    if (b.innerText === correct) {
      b.classList.add("correct");
    }
    if (b.innerText === btn.innerText && btn.innerText !== correct) {
      b.classList.add("wrong");
    }
  });
  if (btn.innerText === correct) score++;
  setTimeout(nextQuestion, 1000);
}

function nextQuestion() {
  current++;
  if (current < quizQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").style.display = "none";
  document.getElementById("result").style.display = "block";
  document.getElementById(
    "score"
  ).innerText = `You scored ${score} out of ${quizQuestions.length}`;
}

function goHome() {
  document.getElementById("setup").style.display = "block";
  document.getElementById("quiz").style.display = "none";
  document.getElementById("result").style.display = "none";
  document.getElementById("customForm").style.display = "none";
}
