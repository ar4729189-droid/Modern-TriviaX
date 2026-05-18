const quizData = [
          {
                    question: "Which property is used to change the background color in CSS?",
                    options: ["a) color", "b) bgcolor", "c) background-color", "d) fill"],
                    correct: 2
          },
          {
                    question: "What does HTML stand for?",
                    options: ["a) Hyper Text Markup Language", "b) High Tech Modern Language", "c) Hyperlink Text Management", "d) None of these"],
                    correct: 0
          },
          {
                    question: "Which JS method is used to write in the browser console?",
                    options: ["a) console.print()", "b) console.log()", "c) console.write()", "d) debug.log()"],
                    correct: 1
          },
          {
                    question: "Which HTML tag is used to define an internal style sheet?",
                    options: ["a) <script>", "b) <css>", "c) <style>", "d) <link>"],
                    correct: 2
          },
          {
                    question: "How do you select an element with id 'demo' in CSS?",
                    options: ["a) .demo", "b) #demo", "c) demo", "d) *demo"],
                    correct: 1
          },
          {
                    question: "Which operator is used to assign a value to a variable in JS?",
                    options: ["a) *", "b) x", "c) =", "d) -"],
                    correct: 2
          },
          {
                    question: "Which CSS property controls the text size?",
                    options: ["a) font-style", "b) text-size", "c) font-size", "d) text-style"],
                    correct: 2
          },
          {
                    question: "How do you write 'Hello World' in an alert box?",
                    options: ["a) msg('Hello World')", "b) alertBox('Hello World')", "c) alert('Hello World')", "d) msgBox('Hello World')"],
                    correct: 2
          },
          {
                    question: "Which HTML attribute is used to define inline styles?",
                    options: ["a) class", "b) font", "c) styles", "d) style"],
                    correct: 3
          },
          {
                    question: "Which is the correct way to write a JS array?",
                    options: ["a) var colors = 'red', 'green'", "b) var colors = ['red', 'green']", "c) var colors = (1:'red', 2:'green')", "d) var colors = 1=('red')"],
                    correct: 1
          }
];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const progress = document.getElementById('progress');
const quizbtn = document.getElementById("main-start-btn")
const quizCard = document.getElementById('quiz-card');
const resultCard = document.getElementById('result-card');
const finalScoreDisplay = document.getElementById('final-score-display');



function loadQuiz() {
          const currentData = quizData[currentQuestion];
          question.innerText = currentData.question;
          optionsContainer.innerHTML = "";
          nextBtn.classList.remove('show-block');

          progress.innerText = `${currentQuestion + 1}/${quizData.length}`;

          currentData.options.forEach((option, index) => {
                    const btn = document.createElement('button');
                    btn.classList.add('option-btn');
                    btn.innerText = option;
                    btn.onclick = () => checkAnswer(index, btn);
                    optionsContainer.appendChild(btn);
          });
}

function checkAnswer(Index, btn) {
          const correctIndex = quizData[currentQuestion].correct;
          const allBtns = document.querySelectorAll('.option-btn');

          allBtns.forEach(b => b.classList.add('no-click'));

          if (Index === correctIndex) {
                    btn.classList.add('correct');
                    score++;
          } else {
                    btn.classList.add('wrong');
                    allBtns[correctIndex].classList.add('correct');
          }

          nextBtn.classList.add('show-block');
}

quizbtn.addEventListener("click", function () {
          document.getElementById("main-start-btn").innerHTML = "quiz started"
});
function startActualQuiz() {
          document.getElementById('quiz-card').classList.add('show-element');
          document.getElementById('stats-board').classList.add('show-element')
          startGlobalTimer();
          loadQuiz();
}

nextBtn.onclick = () => {
          currentQuestion++;
          if (currentQuestion < quizData.length) {
                    loadQuiz();
          } else {
                    quizCard.classList.add('hide');
                    resultCard.classList.remove('hide');
                    resultCard.classList.add('show-flex');
                    finalScoreDisplay.innerText = `Your final score is: ${score} / ${quizData.length}`;
          }
};

loadQuiz();