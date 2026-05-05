const darkMode = document.getElementById("darkmode");
    darkMode.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        // ganti icon
        if (document.body.classList.contains("dark")) {
            darkMode.classList.replace("bx-moon", "bx-sun");
        } else {
            darkMode.classList.replace("bx-sun", "bx-moon");
        }
    });
