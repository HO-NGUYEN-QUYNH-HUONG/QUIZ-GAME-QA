const highScoresList = document.getElementById("highScoresList");

// QGT-9: Đọc localStorage an toàn, tránh crash SyntaxError khi dữ liệu hỏng
let highScores = [];
try {
    const parsed = JSON.parse(localStorage.getItem("highScores"));
    highScores = Array.isArray(parsed) ? parsed : [];
} catch (err) {
    console.error("Dữ liệu highScores bị lỗi định dạng:", err);
    highScores = [];
}

if (highScores.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "no-scores";
    emptyMsg.textContent = "No high scores yet!";
    highScoresList.appendChild(emptyMsg);
} else {
    highScoresList.innerHTML = "";
    highScores
        .slice(0, 5) // Chỉ lấy tối đa 5 người top đầu
        .forEach((score, index) => {
            const rankText = index < 3 ? `Top ${index + 1}` : `${index + 1}`;
            const className = index === 0 ? "top1" : "high-score";

            const li = document.createElement("li");
            li.className = className;

            // QGT-6 (giữ nguyên textContent chống XSS) + QGT-18 (tách span chống rớt dòng)
            const nameSpan = document.createElement("span");
            nameSpan.className = "score-name";
            nameSpan.textContent = `${rankText} - ${score.name}`;
            nameSpan.title = `${rankText} - ${score.name}`; // Rê chuột vào xem tên đầy đủ

            const valueSpan = document.createElement("span");
            valueSpan.className = "score-value";
            valueSpan.textContent = `: ${score.score}`;

            li.appendChild(nameSpan);
            li.appendChild(valueSpan);
            highScoresList.appendChild(li);
        });
}