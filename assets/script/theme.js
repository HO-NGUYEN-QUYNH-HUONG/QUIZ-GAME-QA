const applyTheme = (theme) => {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark", isDark);

    const themeButton = document.getElementById("themeBtn");
    if (themeButton) {
        themeButton.textContent = isDark ? "☀️" : "🌙";
        themeButton.title = isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối";
    }
};

// Áp dụng theme NGAY khi mở bất kỳ trang nào (kể cả trang không có #themeBtn)
const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

// Gắn sự kiện click nếu trang hiện tại có nút #themeBtn
const themeButton = document.getElementById("themeBtn");
if (themeButton) {
    themeButton.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
        localStorage.setItem("theme", nextTheme);
        applyTheme(nextTheme);
    });
}