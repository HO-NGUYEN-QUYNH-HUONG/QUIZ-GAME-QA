const themeButton = document.getElementById("themeBtn");

if (themeButton) {

    // Khi mở web
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }

    // Khi bấm nút
    themeButton.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme","dark");
        } else {
            localStorage.setItem("theme","light");
        }

    });

}