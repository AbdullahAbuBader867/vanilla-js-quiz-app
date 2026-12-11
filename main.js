// ======================
// ====== Elements ======
// ======================
const quiz = document.querySelector(".quiz");
    // Timer 
const stopwatch = document.querySelector(".stopwatch");
const timer = document.getElementById("timer");
    // progress track
const progressTrack = document.querySelector(".progress-bar");
    // Question and Multi Chooses
const counterQuestion = document.getElementById("counterQuestion");
const question = document.getElementById("question");

const btnNextQuestion = document.getElementById("nextQuestion");

const multiChooses = document.querySelector(".multi-chooses");
    // Result of Quiz
const result = document.querySelector(".quiz-app .result");
const score = document.querySelector(".quiz-app .result .score");
const message = document.querySelector(".quiz-app .result .message");
const btnAgain = document.getElementById("btnAgain");

// ======================
// ======= States =======
// ======================
    // Initializ Timer
let timerOfQuestion = 15;
    // Initialize Score Value
let scoreValue = 0;
    // Initializ stopTimer
let stopTimer;
    // Initializ currQuestion
let currQuestion;
localStorage.setItem("currQuestion",0);
    // Data of Quiz
let questions = [
    {
        id: 1,
        question: "Which language runs in the browser?",
        answers: [
            { text: "Python", correct: false },
            { text: "JavaScript", correct: true },
            { text: "C++", correct: false },
            { text: "PHP", correct: false }
        ]
    },
    {
        id: 2,
        question: "Which keyword declares a variable that cannot be reassigned?",
        answers: [
            { text: "let", correct: false },
            { text: "var", correct: false },
            { text: "const", correct: true },
            { text: "static", correct: false }
        ]
    },
    {
        id: 3,
        question: "Which method adds an element to the end of an array?",
        answers: [
            { text: "push()", correct: true },
            { text: "pop()", correct: false },
            { text: "shift()", correct: false },
            { text: "unshift()", correct: false }
        ]
    },
    {
        id: 4,
        question: "What does JSON.parse() do?",
        answers: [
            { text: "Converts an object into a JSON string", correct: false },
            { text: "Converts a JSON string into a JavaScript value", correct: true },
            { text: "Deletes JSON data", correct: false },
            { text: "Stores data in localStorage", correct: false }
        ]
    },
    {
        id: 5,
        question: "Which method selects an element using a CSS selector?",
        answers: [
            { text: "getElementById()", correct: false },
            { text: "querySelector()", correct: true },
            { text: "createElement()", correct: false },
            { text: "appendChild()", correct: false }
        ]
    },
    {
        id: 6,
        question: "What does the filter() method return?",
        answers: [
            { text: "A single matching element", correct: false },
            { text: "A new array containing matching elements", correct: true },
            { text: "A boolean value", correct: false },
            { text: "The original array with changed elements", correct: false }
        ]
    },
    {
        id: 7,
        question: "Which method converts an array into a single value?",
        answers: [
            { text: "map()", correct: false },
            { text: "filter()", correct: false },
            { text: "reduce()", correct: true },
            { text: "forEach()", correct: false }
        ]
    },
    {
        id: 8,
        question: "Which method checks whether at least one array element passes a condition?",
        answers: [
            { text: "every()", correct: false },
            { text: "some()", correct: true },
            { text: "find()", correct: false },
            { text: "sort()", correct: false }
        ]
    },
    {
        id: 9,
        question: "Which method creates a new array without modifying the original array?",
        answers: [
            { text: "splice()", correct: false },
            { text: "sort()", correct: false },
            { text: "slice()", correct: true },
            { text: "reverse()", correct: false }
        ]
    },
    {
        id: 10,
        question: "What does localStorage.getItem() return?",
        answers: [
            { text: "Always a number", correct: false },
            { text: "A string or null", correct: true },
            { text: "Always an object", correct: false },
            { text: "A boolean value", correct: false }
        ]
    }
];

// ======================
// ======= Events =======
// ======================
    // Handle Clicked on answer
multiChooses.addEventListener("click",(e)=>{
    const answer = e.target.closest(".answer");
    if(!answer) return;
    const allMultiChooses = document.querySelectorAll(".answer");
    // Get correct answer
    const correct = answer.dataset.answer;
    // Initializ correct answer
    let correctAnswer;
    // disabled all answers and Get correct answer
    allMultiChooses.forEach(item=>{
        item.classList.add("disabled");
        if(item.dataset.answer === "true"){
            correctAnswer = item;
        };
    });
    // Add Class on answer and stop timer and show btn next
    if(correct === "true"){
        clearInterval(stopTimer);
        correctAnswer.classList.add("correct");
        scoreValue += 1;
        btnNextQuestion.hidden = false;
    } else if(correct === "false"){
        clearInterval(stopTimer);
        answer.classList.add("wrong");
        correctAnswer.classList.add("correct");
        btnNextQuestion.hidden = false;
    }
});
    // Move Into Next Question and reset timer
btnNextQuestion.addEventListener("click",()=>{
    btnNextQuestion.hidden = true;
    stopwatch.classList.remove("danger");
    currQuestion = Number(localStorage.getItem("currQuestion"));

    clearInterval(stopTimer);
    if(currQuestion < questions.length) {
        timerOfQuestion = 15;
        displayQuestion(questions);
        stopTimer = setInterval(countDown,1000);
    }
    if(currQuestion === questions.length) {
        displayReuslt();
        return ;
    }
});
    // Reset Quiz 
btnAgain.addEventListener("click",()=>{
    resetAndShuffled();
});

// ======================
// ======= Render =======
// ======================
    // shuffle Questions
function shuffleQuestions(questions){
    const shuffled = [...questions];

    for(let i = shuffled.length - 1; i > 0; i--) {
        const randemIndex = Math.floor(Math.random() * ( i + 1 ));
        // Swapping
        [shuffled[i],shuffled[randemIndex]] = [shuffled[randemIndex],shuffled[i]]
    }

    return shuffled;
};
    // Timer of Question
function countDown(){
    if(timerOfQuestion === 0) {
        clearInterval(stopTimer);

        stopwatch.classList.remove("danger");

        currQuestion = Number(localStorage.getItem("currQuestion"));
        // Move into Next Question
        if(currQuestion < questions.length){
            // Display Next Question
            displayQuestion(questions);
            // Reset timerOfQuestion
            timerOfQuestion = 15;
            stopTimer = setInterval(countDown,1000);
        } else if(currQuestion === questions.length){
            displayReuslt();
        }
    }
    if(timerOfQuestion < 6) {
        stopwatch.classList.add("danger");
    }

    timer.textContent = timerOfQuestion;
    timerOfQuestion--;

};
    // Display Question
function displayQuestion(questions){
    const chooseStyle = ["A","B","C","D"];
    const totalQuestion = questions.length;

    currQuestion = localStorage.getItem("currQuestion");
    currQuestion = Number(currQuestion);

    if(currQuestion < totalQuestion){
        // console.log(`currQuestion: ${currQuestion}, totalQuestion: ${totalQuestion}`);
        // show progress track
        progressTrack.style.width = `${((currQuestion+1)/totalQuestion)*100}%`;
        // console.log(`show progress track ${((currQuestion+1)/totalQuestion)*100}%`)
        // display counterQuestion
        counterQuestion.innerHTML = `Question ${currQuestion + 1} / ${totalQuestion}`;
        // display question
        question.textContent = questions[currQuestion].question;
        // Reset multiChooses
        multiChooses.innerHTML = "";
        // display Multi choose
        questions[currQuestion].answers.forEach((answer,index)=>{
            multiChooses.innerHTML += `<li class="answer " data-answer="${answer.correct}">${chooseStyle[index]}) ${answer.text}</li>`
        });
        // Increase currQuestion or next question and saved
        currQuestion += 1;
        localStorage.setItem("currQuestion",currQuestion);
    }
};
    // Run First Load page
displayQuestion(questions);
stopTimer = setInterval(countDown,1000);
    // Return Score and Message
function resultQuiz(scoreValue,totalQuestion){

    const precent = (scoreValue / totalQuestion)*100;
    let msg;
    if(precent >= 80) msg = "Excellent! You're a quiz master 🏆";
    else if(precent >= 60 && precent <= 79) msg = "Good job! Keep it up 👍";
    else if(precent >= 40 && precent <= 59) msg = "Not bad — review and try again.";
    else if(precent < 40) msg = "Keep practicing! 💪";

    return {scoreValue:scoreValue, msg: msg};
};
    // Reset Quiz and Shuffled quesions
function resetAndShuffled(){
    result.hidden = true;
    quiz.hidden = false;
    stopwatch.classList.remove("danger");
    // Reset currQuestion
    localStorage.setItem("currQuestion",0);
    timerOfQuestion = 15;
    scoreValue = 0;

    clearInterval(stopTimer);
    questions = shuffleQuestions(questions);
    displayQuestion(questions);
    stopTimer = setInterval(countDown,1000);
};
    // Display Result
function displayReuslt(){
    result.hidden = false;
    quiz.hidden = true;
    
    const totalQuestion = questions.length;
    const resultScore = resultQuiz(scoreValue,totalQuestion);
    score.innerHTML = `${resultScore.scoreValue} / ${totalQuestion}`;
    message.textContent = resultScore.msg;
};