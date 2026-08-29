document.addEventListener("DOMContentLoaded", () => {
    const openBtn = document.getElementById("openRulesBtn");
    const closeBtn = document.getElementById("closeRulesBtn");
    const modal = document.getElementById("rulesModal");

    openBtn.addEventListener("click", () => {
        modal.classList.add("show");
    });

    closeBtn.addEventListener("click", () => {
        modal.classList.remove("show");
    });

    window.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.classList.remove("show");
        }
    });
});
