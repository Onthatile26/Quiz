//variables
let questions = [];
let currentQuestion = 0;
let score = 0;

// Elements
const questionSection = document.getElementById("question-section");
const scoreElement = document.getElementById("score");
const questionNumberElement = document.getElementById("question-number");
const totalQuestionsElement = document.getElementById("total-questions");
const answerBtn = document.getElementById("answer-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

// Fetch questions from JSON
fetch("questions.json")
  .then(response => response.json())
  .then(data => {
    questions = data;
    totalQuestionsElement.textContent = questions.length;
    showQuestion();
  })
  .catch(error => console.error("Error loading questions:", error));

// Function to show question
function showQuestion() {
  const q = questions[currentQuestion];
  questionNumberElement.textContent = currentQuestion + 1;

  questionSection.innerHTML = `
    <h3>${q.question}</h3>
    ${q.options
      .map(
        (option, index) => `
      <div class="option">
        <input type="radio" name="answer" id="option${index}" value="${index}">
        <label for="option${index}">${option}</label>
      </div>
    `
      )
      .join("")}
  `;
}

// Button clicked
answerBtn.addEventListener("click", () => {
  const selected = document.querySelector('input[name="answer"]:checked');
  if (!selected) {
    alert("Please select an answer!");
    return;
  }

  const selectedIndex = parseInt(selected.value);
  const correctIndex = questions[currentQuestion].correctIndex;
  const options = document.querySelectorAll(".option");


  options.forEach(option => {
    option.querySelector("input").disabled = true;
  });

  
  if (selectedIndex === correctIndex) {
    options[selectedIndex].classList.add("correct"); 
    score++;
    scoreElement.textContent = score;
  } 
  else {
    options[selectedIndex].classList.add("wrong"); 
    
  }

  answerBtn.classList.add("hide");
  nextBtn.classList.remove("hide");
});

// Show next question
nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
    answerBtn.classList.remove("hide");
    nextBtn.classList.add("hide");
  } else {
    showResult();
  }
});

// Show final score
function showResult() {
  //  performance message 
  let performanceMessage = "";
  const percentage = (score / questions.length) * 100;
  if (percentage === 100) {
    performanceMessage = " Excellent You got a perfect score";
  } else if (percentage >= 80) {
    performanceMessage = " Great job You really know your stuff.";
  } else if (percentage >= 50) {
    performanceMessage = " Not bad Keep practicing and you'll improve.";
  } else {
    performanceMessage = " Keep trying Review the questions and try again.";
  }

  questionSection.innerHTML = `
    <h2>Quiz Completed!</h2>
    <p>You scored <strong>${score}</strong> out of <strong>${questions.length}</strong>.</p>
    <p>${performanceMessage}</p> <!-- ADDED PERFORMANCE MESSAGE -->
  `;
  answerBtn.classList.add("hide");
  nextBtn.classList.add("hide");
  restartBtn.classList.remove("hide");
}

// Restart quiz
restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  scoreElement.textContent = score;
  restartBtn.classList.add("hide");
  answerBtn.classList.remove("hide");
  nextBtn.classList.add("hide");
  showQuestion();
});
