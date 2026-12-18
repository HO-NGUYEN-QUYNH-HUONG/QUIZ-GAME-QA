// Lấy các phần tử HTML
const question = document.getElementById("question");
const choices = Array.from(document.getElementsByClassName("choice-text"));
const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("score");
const progressBarFull = document.getElementById("progressBarFull");
const loader = document.getElementById("loader");
const game = document.getElementById("game");
const timerText = document.getElementById("timer");

// Biến game
let currentQuestion = {};
let acceptingAnswers = false;
let score = 0;
let questionCounter = 0;
let availableQuestions = [];
let timeLeft = 30; // Tổng 30 giây cho cả 5 câu
let timerInterval;
let questions = [];

// Constants
const CORRECT_BONUS = 10;
const MAX_QUESTIONS = 5;
const TIME_PENALTY = 5; // Trừ 5 điểm nếu hết giờ
const WRONG_PENALTY = 5; // Trừ 5 điểm khi trả lời sai

// Hàm hiển thị modal lỗi sinh động (QGT-12)
function showErrorModal(message) {
    loader.classList.add("hidden");
    game.classList.add("hidden");

    const overlay = document.createElement("div");
    overlay.className = "error-overlay";

    const modal = document.createElement("div");
    modal.className = "error-modal";

    const icon = document.createElement("div");
    icon.className = "error-icon";
    icon.textContent = "⚠️";

    const title = document.createElement("h2");
    title.className = "error-title";
    title.textContent = "Không tải được câu hỏi!";

    const desc = document.createElement("p");
    desc.className = "error-message";
    desc.textContent = message;

    const actions = document.createElement("div");
    actions.className = "error-actions";

    const retryBtn = document.createElement("button");
    retryBtn.className = "error-btn retry";
    retryBtn.textContent = "Thử lại";
    retryBtn.addEventListener("click", () => window.location.reload());

    const homeBtn = document.createElement("button");
    homeBtn.className = "error-btn home";
    homeBtn.textContent = "Về trang chủ";
    homeBtn.addEventListener("click", () => window.location.assign("/index.html"));

    actions.appendChild(retryBtn);
    actions.appendChild(homeBtn);
    modal.appendChild(icon);
    modal.appendChild(title);
    modal.appendChild(desc);
    modal.appendChild(actions);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
}

// Lấy dữ liệu từ questions.json (QGT-12)
fetch("./questions.json")
    .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    })
    .then((loadedQuestions) => {
        questions = shuffleArray(loadedQuestions);
        availableQuestions = [...questions];
        startGame();
    })
    .catch((err) => {
        console.error("Lỗi tải câu hỏi:", err);
        showErrorModal(
            "Đã có sự cố khi tải dữ liệu câu hỏi từ máy chủ. Bạn vui lòng kiểm tra lại kết nối hoặc thử tải lại trang nhé!"
        );
    });

// Bắt đầu trò chơi
const startGame = () => {
    questionCounter = 0;
    score = 0;
    timeLeft = 30;
    game.classList.remove("hidden");
    loader.classList.add("hidden");
    startTimer(); // QGT-8: Bật đồng hồ 1 lần duy nhất cho cả lượt chơi
    getNewQuestion();
};

// Lấy câu hỏi mới
const getNewQuestion = () => {
    if (availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS) {
        endGame();
        return;
    }

    questionCounter++;
    progressText.innerText = `Question ${questionCounter}/${MAX_QUESTIONS}`;
    progressBarFull.style.width = `${(questionCounter / MAX_QUESTIONS) * 100}%`;

    const questionIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[questionIndex];
    question.innerText = currentQuestion.question;

    choices.forEach((choice) => {
        const number = choice.dataset["number"];
        choice.innerText = currentQuestion["choice" + number];
    });

    availableQuestions.splice(questionIndex, 1);
    acceptingAnswers = true;
};

// Xử lý sự kiện click vào CẢ KHUNG đáp án gồm cả chữ A/B/C/D (QGT-14)
choices.forEach((choice) => {
    const container = choice.parentElement; // .choice-container
    container.addEventListener("click", () => {
        if (!acceptingAnswers) return;

        acceptingAnswers = false;

        const selectedAnswer = parseInt(choice.dataset["number"]);
        const isCorrect = selectedAnswer === currentQuestion.answer;

        container.classList.add(isCorrect ? "correct" : "incorrect");
        incrementScore(isCorrect ? CORRECT_BONUS : -WRONG_PENALTY);

        setTimeout(() => {
            container.classList.remove("correct", "incorrect");
            getNewQuestion();
        }, 1000);
    });
});

// Cập nhật điểm
const incrementScore = (num) => {
    score += num;
    scoreText.innerText = score;
};

// Xáo trộn câu hỏi (Fisher-Yates Shuffle)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Đếm ngược thời gian liên tục 30s cho cả lượt chơi (QGT-7 & QGT-8)
function startTimer() {
    clearInterval(timerInterval);
    timerText.innerText = `⏳ ${timeLeft}s`;
    timerText.classList.remove("low-time", "time-up");

    timerInterval = setInterval(() => {
        timeLeft--;
        timerText.innerText = `⏳ ${timeLeft}s`;

        if (timeLeft <= 10 && timeLeft > 0) {
            timerText.classList.add("low-time"); // Màu cam + nhấp nháy
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerText.classList.add("time-up"); // Đổi sang màu đỏ
            incrementScore(-TIME_PENALTY); // QGT-7: Trừ 5 điểm khi hết giờ
            endGame(); // Hết 30s tổng -> kết thúc lượt chơi
        }
    }, 1000);
}

// Lưu điểm cao
const saveHighScore = (score) => {
    const username = localStorage.getItem("username");
    if (!username) return;

    const highScores = JSON.parse(localStorage.getItem("highScores")) || [];
    const newScore = { name: username, score: score };

    highScores.push(newScore);
    highScores.sort((a, b) => b.score - a.score);
    highScores.splice(5); // Chỉ giữ lại 5 điểm cao nhất

    localStorage.setItem("highScores", JSON.stringify(highScores));
};

// Kết thúc game
const endGame = () => {
    clearInterval(timerInterval);
    saveHighScore(score);
    localStorage.setItem("mostRecentScore", score);
    window.location.assign("/end.html");
};