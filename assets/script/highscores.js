const highScoresList = document.getElementById("highScoresList");
const highScores = JSON.parse(localStorage.getItem("highScores")) || [];

if (highScores.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "no-scores";
    emptyMsg.textContent = "No high scores yet!";
    highScoresList.appendChild(emptyMsg);
} else {
    highScoresList.innerHTML = ""; // Xóa sạch danh sách cũ nếu có
    highScores
        .slice(0, 5) // Chỉ lấy tối đa 5 người top đầu
        .forEach((score, index) => {
            const rankText = index < 3 ? `Top ${index + 1}` : index + 1;
            const className = index === 0 ? "top1" : "high-score"; // Tô đỏ Top 1

            const li = document.createElement("li");
            li.className = className;
            li.textContent = `${rankText} - ${score.name}: ${score.score}`;

            highScoresList.appendChild(li);
        });
}