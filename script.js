const quizData = [
    {
        question: "1. You receive an email from 'security@paypa1.com' saying your account will be locked in 1 hour. What is the biggest red flag?",
        options: [
            "The email mentions PayPal",
            "The fake domain uses '1' instead of 'l' and creates false urgency",
            "The email was sent at night"
        ],
        answer: 1
    },
    {
        question: "2. What should you do before clicking a link in an unexpected email?",
        options: [
            "Click it quickly to see if it is real",
            "Forward it to your friends",
            "Hover over the link to inspect the real URL first"
        ],
        answer: 2
    },
    {
        question: "3. Which security feature helps protect your account even if a phisher steals your password?",
        options: [
            "Two-Factor Authentication (2FA)",
            "Using a shorter password",
            "Saving passwords in plain text"
        ],
        answer: 0
    }
];

let current = 0;
let score = 0;

function loadQuestion() {
    const q = quizData[current];
    document.getElementById("question").textContent = q.question;
    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";
    document.getElementById("result").textContent = "";

    q.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.style.display = "block";
        btn.style.margin = "8px 0";
        btn.style.padding = "10px";
        btn.style.cursor = "pointer";
        btn.onclick = () => checkAnswer(index);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const correct = quizData[current].answer;
    const result = document.getElementById("result");
    if (selected === correct) {
        score++;
        result.textContent = "Correct!";
        result.style.color = "#4ade80";
    } else {
        result.textContent = "Incorrect. Review the red flags above and try again.";
        result.style.color = "#f87171";
    }
}

function nextQuestion() {
    current++;
    if (current < quizData.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz").innerHTML =
            `<h2>Quiz Complete!</h2><p>Your score: ${score} / ${quizData.length}</p>`;
    }
}

loadQuestion();
