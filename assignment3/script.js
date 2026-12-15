
// 1. Create questions array

const question = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        correctAnswer: "Hyper Text Markup Language"
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        correctAnswer: "CSS"
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["var", "int", "string", "float"],
        correctAnswer: "var"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "#", "<!-- -->", "**"],
        correctAnswer: "//"
    },
    {
        question: "Which method selects an element by ID?",
        options: [
            "getElementById()",
            "getElementsByClass()",
            "queryAll()",
            "selectId()"
        ],
        correctAnswer: "getElementById()"
    },
    {
        question: "Which method adds an element to the end of an array?",
        options: ["pop()", "push()", "shift()", "slice()"],
        correctAnswer: "push()"
    },
    {
        question: "Which event occurs when a button is clicked?",
        options: ["mouseover", "change", "click", "submit"],
        correctAnswer: "click"
    },
    {
        question: "Which keyword is used to define a function?",
        options: ["function", "method", "define", "func"],
        correctAnswer: "function"
    }
];


// 2. Get HTML elements

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const resultElement = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");
const quizElement = document.getElementById("quiz");
const finalScreen = document.getElementById("finalScreen");
const finalScore = document.getElementById("finalScore");
const feedback = document.getElementById("feedback");
const restartBtn = document.getElementById("restartBtn");


// 3. Create index and score variables

let currentQuestionIndex = 0;
let score = 0;


// 4. Display question

function showQuestion() {

    nextBtn.disabled = true;
    resultElement.textContent = "";
    optionsElement.innerHTML = "";

    let currentQuestion = question[currentQuestionIndex];

    questionElement.textContent = currentQuestion.question;

    currentQuestion.options.forEach(function(option) {

        let button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        button.addEventListener("click", function() {
            checkAnswer(button, option);
        });

        optionsElement.appendChild(button);

    });
}


// 5. Check answer

function checkAnswer(selectedButton, selectedOption) {

    let currentQuestion = question[currentQuestionIndex];

    let allButtons = optionsElement.querySelectorAll("button");

    allButtons.forEach(function(button) {
        button.disabled = true;
    });

    if (selectedOption === currentQuestion.correctAnswer) {

        selectedButton.classList.add("correct");

        resultElement.textContent = "Correct Answer!";

        score++;

    } else {

        selectedButton.classList.add("wrong");

        resultElement.textContent =
            "Wrong Answer! Correct answer: " +
            currentQuestion.correctAnswer;

        allButtons.forEach(function(button) {

            if (button.textContent === currentQuestion.correctAnswer) {
                button.classList.add("correct");
            }

        });

    }

    nextBtn.disabled = false;
}


// 6. Next question

nextBtn.addEventListener("click", function() {

    currentQuestionIndex++;

    if (currentQuestionIndex < question.length) {

        showQuestion();

    } else {

        showFinalScore();

    }

});


// 7. Show final score

function showFinalScore() {

    quizElement.style.display = "none";
    finalScreen.style.display = "block";

    finalScore.textContent =
        "You scored " + score + " out of " + question.length;

    if (score >= 7) {

        feedback.textContent = "Excellent! Great job!";

    } else if (score >= 4) {

        feedback.textContent = "Good effort! Keep practicing!";

    } else {

        feedback.textContent = "Keep learning! You can do better!";

    }

}


// 8. Restart quiz

restartBtn.addEventListener("click", function() {

    currentQuestionIndex = 0;
    score = 0;

    finalScreen.style.display = "none";
    quizElement.style.display = "block";

    showQuestion();

});


// 9. Start quiz

showQuestion();
