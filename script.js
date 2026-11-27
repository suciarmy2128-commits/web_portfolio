// 1. Efek Teks Mengetik Otomatis (Bilingual)
const sentences = [
    "Information Systems Student • FMIPA UNTAN",
    "Mahasiswi Sistem Informasi • FMIPA UNTAN",
    "Passionate in Traveling & Cooking",
    "NIM: H1101261082"
];

let sentenceIdx = 0;
let charIdx = 0;
let isDeleting = false;
const typingEl = document.getElementById("typing-text");

function typeEffect() {
    const currentText = sentences[sentenceIdx];
    if (isDeleting) {
        typingEl.textContent = currentText.substring(0, charIdx - 1);
        charIdx--;
    } else {
        typingEl.textContent = currentText.substring(0, charIdx + 1);
        charIdx++;
    }

    let speed = isDeleting ? 45 : 90;

    if (!isDeleting && charIdx === currentText.length) {
        speed = 1800;
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        sentenceIdx = (sentenceIdx + 1) % sentences.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}
typeEffect();

// 2. Partikel Emas Melayang di Bagian Hero
const particlesContainer = document.getElementById("particles");
for (let i = 0; i < 20; i++) {
    const dot = document.createElement("span");
    const size = Math.random() * 8 + 4 + "px";
    dot.style.width = size;
    dot.style.height = size;
    dot.style.left = Math.random() * 100 + "%";
    dot.style.top = Math.random() * 100 + "%";
    dot.style.animationDelay = Math.random() * 5 + "s";
    dot.style.animationDuration = Math.random() * 6 + 5 + "s";
    particlesContainer.appendChild(dot);
}

// 3. Animasi Muncul Halus Saat Scroll
function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 80) {
            el.classList.add("active");
        }
    });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// 4. Tombol Switch Bahasa (English <-> Indonesia)
let currentLang = "en";
function toggleLanguage() {
    currentLang = currentLang === "en" ? "id" : "en";
    const translatableElements = document.querySelectorAll("[data-en]");

    translatableElements.forEach((el) => {
        el.innerHTML = el.getAttribute(`data-${currentLang}`);
    });
}

// 5. Tombol Filter Partisi Materi
function filterMateri(kategori, btn) {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const p1 = document.getElementById("partisi1");
    const p2 = document.getElementById("partisi2");

    if (kategori === "all") {
        p1.style.display = "block";
        p2.style.display = "block";
    } else if (kategori === "partisi1") {
        p1.style.display = "block";
        p2.style.display = "none";
    } else if (kategori === "partisi2") {
        p1.style.display = "none";
        p2.style.display = "block";
    }
}