const darkMode = document.getElementById("darkmode");
<<<<<<< HEAD
const body = document.body;
const textElement = document.getElementById("changing-text");

/* --- 1. LOGIKA DARK MODE --- */
// Cek preferensi user di localStorage saat halaman dimuat
if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
    darkMode.classList.replace("bx-moon", "bx-sun");
}

darkMode.addEventListener("click", () => {
    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        darkMode.classList.replace("bx-moon", "bx-sun");
        localStorage.setItem("theme", "dark");
    } else {
        darkMode.classList.replace("bx-sun", "bx-moon");
        localStorage.setItem("theme", "light");
    }
});


/* --- 2. ANIMASI GANTI NAMA PAHLAWAN --- */
// Daftar nama pahlawan yang akan muncul bergantian
const pahlawan = ["frans kaisiepo", "Moh. Hatta",];
let index = 0;

function changeText() {
    if (textElement) {
        textElement.style.opacity = 0; // Efek menghilang halus (sinkron dengan CSS)

        setTimeout(() => {
            textElement.innerHTML = pahlawan[index];
            textElement.style.opacity = 1; // Muncul kembali
            index = (index + 1) % pahlawan.length; // Geser ke nama berikutnya
        }, 500); // Tunggu 0.5 detik saat teks transparan
    }
}

// Jalankan fungsi ganti teks setiap 3 detik
setInterval(changeText, 3000);


/* --- 3. EFEK SHADOW HEADER SAAT SCROLL --- */
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    // Menambah class 'shadow' jika layar di-scroll lebih dari 0px
    header.classList.toggle("shadow", window.scrollY > 0);
});

/* --- 4. ANIMASI MUNCUL SAAT SCROLL (TEAM SECTION) --- */
const teamBoxes = document.querySelectorAll('.team-box');

const observerOptions = {
    threshold: 0.2 // Animasi jalan saat 20% bagian team terlihat di layar
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

teamBoxes.forEach(box => {
    observer.observe(box);
}); 
=======
    darkMode.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        // ganti icon
        if (document.body.classList.contains("dark")) {
            darkMode.classList.replace("bx-moon", "bx-sun");
        } else {
            darkMode.classList.replace("bx-sun", "bx-moon");
        }
    });
>>>>>>> 27a02a96ab50abef65a79b72d39f04ec7bacb77c
