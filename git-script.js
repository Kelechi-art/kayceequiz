const questions = [
  {
    question: "What is GitHub mainly used for?",
    options: [
      "Cloud storage for any files",
      "Hosting and managing Git repositories",
      "Running databases online",
      "Building desktop applications"
    ],
    answer: 1
  },

  {
    question: "Which command is used to copy a repository from GitHub to your local machine?",
    options: ["git push", "git pull", "git clone", "git init"],
    answer: 2
  },

  {
    question: "What is a 'pull request' on GitHub?",
    options: [
      "Requesting to delete a repository",
      "Requesting to add your changes into another branch",
      "Requesting to clone a repository",
      "Requesting to download files"
    ],
    answer: 1
  },

  {
    question: "Which GitHub feature allows you to track and discuss bugs or enhancements?",
    options: ["Projects", "Actions", "Issues", "Branches"],
    answer: 2
  },

  {
    question: "What does the 'git push' command do?",
    options: [
      "Sends local commits to a remote repository",
      "Downloads commits from a remote repository",
      "Creates a new repository",
      "Switches branches"
    ],
    answer: 0
  }
];



let currentQuestionIndex = 0;
let score = 0;
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("nextButton");
const scoreElement = document.getElementById("result");


function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;
  optionsElement.innerHTML = "";
    
  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.innerText = option;
    button.classList.add("option");
    button.addEventListener("click", () => selectAnswer(index));
    optionsElement.appendChild(button);
  });

  nextButton.style.display = "none";
}

function selectAnswer(selectedIndex) {
  const currentQuestion = questions[currentQuestionIndex];
  const options = document.querySelectorAll(".option");
  if (selectedIndex === currentQuestion.answer) {
    options[selectedIndex].classList.add("correct");
    score++;
  } else {
    options[selectedIndex].classList.add("wrong");
    options[currentQuestion.answer].classList.add("correct");
  }
  disableOptions();
}

function disableOptions() {
  const options = document.querySelectorAll(".option");
  options.forEach((option) => (option.disabled = true));
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz").classList.add("result");
  scoreElement.classList.remove("result");
  scoreElement.innerHTML =  `
    <h2>Result</h2>
    <p id="score">Your score: ${score}</p>
    <button onclick="quizReload()">Restart Quiz</button>
  `;
}

function quizReload () {
  currentQuestionIndex = 0;
  score = 0;
  scoreElement.classList.add("result");
  document.getElementById("quiz").classList.remove("result");
  loadQuestion();
}

loadQuestion();