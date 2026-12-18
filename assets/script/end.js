const username = document.getElementById('username');
const saveScoreBtn = document.getElementById('saveScoreBtn');
const finalScore = document.getElementById('finalScore');
const rawScore = localStorage.getItem('mostRecentScore');

// Kiểm tra điểm hợp lệ (QGT-10, QGT-13)
const hasValidScore = rawScore !== null && rawScore.trim() !== '' && !Number.isNaN(Number(rawScore));
const mostRecentScore = hasValidScore ? Number(rawScore) : null;

// Đọc highScores an toàn (phòng lỗi dữ liệu hỏng)
let highScores = [];
try {
    const parsed = JSON.parse(localStorage.getItem("highScores"));
    highScores = Array.isArray(parsed) ? parsed : [];
} catch {
    highScores = [];
}

const MAX_HIGH_SCORES = 5;

// QGT-13: Hiển thị điểm hoặc giao diện gọn đẹp nếu chưa có lượt chơi
const form = document.querySelector("form");
const playAgainBtn = document.querySelector('a[href="/game.html"], a[href="game.html"], a.btn');

if (hasValidScore) {
    finalScore.innerText = mostRecentScore;
} else {
    finalScore.innerText = "0";
    finalScore.classList.add("score-empty"); // Kéo số 0 lại gần khung thông báo

    const notice = document.createElement("div");
    notice.className = "no-score-notice";

    const badge = document.createElement("span");
    badge.className = "no-score-badge";
    badge.textContent = "Chưa có lượt chơi nào";

    const desc = document.createElement("p");
    desc.textContent = "Hãy chơi một ván để ghi điểm vào bảng xếp hạng nhé!";

    notice.appendChild(badge);
    notice.appendChild(desc);
    finalScore.insertAdjacentElement("afterend", notice);

    // Ẩn hẳn form nhập tên + nút Save khi chưa chơi
    if (form) form.classList.add("hidden");

    // Đổi nút "Play Again" thành "Play Now" cho hợp ngữ cảnh
    if (playAgainBtn) playAgainBtn.textContent = "Play Now";
}

// Hàm cập nhật trạng thái nút Save (QGT-10, QGT-11, QGT-15)
const updateSaveButton = () => {
    const trimmedName = username.value.trim();
    saveScoreBtn.disabled = !hasValidScore || trimmedName.length === 0;
};

// QGT-15: Dùng 'input' thay cho 'keyup' để bắt cả chuột phải -> Paste
username.addEventListener("input", updateSaveButton);
updateSaveButton(); // Khởi tạo trạng thái nút ngay khi mở trang

const saveHighScore = (e) => {
    e.preventDefault();

    const trimmedName = username.value.trim();
    if (!hasValidScore || !trimmedName) return; // Chặn cứng lần 2 (QGT-10, QGT-11)

    const score = {
        score: mostRecentScore,
        name: trimmedName
    };

    highScores.push(score);
    highScores.sort((a, b) => Number(b.score) - Number(a.score));
    highScores.splice(MAX_HIGH_SCORES);

    localStorage.setItem("highScores", JSON.stringify(highScores));
    window.location.assign("/");
};